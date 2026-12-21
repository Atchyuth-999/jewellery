import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, Lock, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS, formatInr } from '../../data/products';
import { OrderRecord } from '../../types/jewellery';
import { PageMeta } from '../../components/SEO/PageMeta';

export function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, addOrder, addresses, profile, notify } = useStore();

  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0];

  const [fullName, setFullName] = useState(defaultAddr?.fullName || profile.fullName || '');
  const [email, setEmail] = useState(profile.email || '');
  const [phone, setPhone] = useState(defaultAddr?.phone || profile.phone || '');
  const [street, setStreet] = useState(defaultAddr?.street || '');
  const [city, setCity] = useState(defaultAddr?.city || profile.city || '');
  const [state, setState] = useState(defaultAddr?.state || '');
  const [pincode, setPincode] = useState(defaultAddr?.pincode || '');
  const [deliveryMethod, setDeliveryMethod] = useState<'insured-courier' | 'boutique-pickup'>(
    'insured-courier'
  );
  const [paymentMethod, setPaymentMethod] = useState<'boutique-reserve' | 'bank-wire' | 'gateway'>(
    'boutique-reserve'
  );
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const discountRate = appliedCoupon === 'HERITAGE10' ? 0.1 : appliedCoupon === 'SUVARNA5' ? 0.05 : 0;
  const discountInr = Math.round(cartSubtotal * discountRate);
  const taxableAmount = Math.max(0, cartSubtotal - discountInr);
  const gstInr = Math.round(taxableAmount * 0.03);
  const totalInr = taxableAmount + gstInr;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (code === 'SUVARNA5' || code === 'HERITAGE10') {
      setAppliedCoupon(code);
      notify(`Privilege code ${code} applied to making & curation value.`, 'success');
    } else {
      notify('Invalid code. Try SUVARNA5 (5% off) or HERITAGE10 (10% off).', 'error');
    }
  };

  const handlePlaceReservation = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    if (paymentMethod === 'gateway') {
      notify(
        'Online card/UPI gateway requires merchant payment credentials & backend webhook setup. Choose Boutique Settlement or Bank Wire Inquiry to reserve your pieces.',
        'error'
      );
      return;
    }

    if (!fullName.trim() || !email.trim() || !phone.trim() || !street.trim() || !city.trim() || !pincode.trim()) {
      notify('Please fill in all required customer and delivery details.', 'error');
      return;
    }

    const orderItems = cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          image: product.images[0],
          priceInr: product.priceInr,
          quantity: item.quantity,
          selectedSize: item.selectedSize,
          selectedFinish: item.selectedFinish,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    const newOrder: OrderRecord = {
      id: `SUV-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      status:
        paymentMethod === 'boutique-reserve'
          ? 'Reserved for Boutique Pickup'
          : 'Order Request Recorded',
      items: orderItems,
      subtotalInr: cartSubtotal,
      gstInr,
      discountInr,
      totalInr,
      paymentMethod:
        paymentMethod === 'boutique-reserve'
          ? 'Reserve for Boutique Settlement'
          : 'NEFT / RTGS Bank Wire Request',
      shippingCity: city.trim(),
    };

    addOrder(newOrder);
    clearCart();
    setConfirmedOrder(newOrder);
    notify(`Reservation ${newOrder.id} recorded successfully.`, 'success');
  };

  if (confirmedOrder) {
    return (
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <PageMeta
          title="Order Reservation Confirmed"
          description="Your Suvarna Atelier jewellery order reservation summary."
        />
        <div className="bg-[#FFFFFF] border border-[#D4AF37]/60 p-8 sm:p-10 space-y-6">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-8 h-8 text-[#8C6B3F]" />
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8C6B3F]">
                Reservation Reference #{confirmedOrder.id}
              </div>
              <h1 className="text-[#3B3028] mt-0.5">{confirmedOrder.status}</h1>
            </div>
          </div>

          <p className="text-[14.5px] text-[#6E5D50] leading-relaxed">
            Thank you, {fullName}. Your bespoke jewellery reservation has been logged on{' '}
            {confirmedOrder.date} ({confirmedOrder.paymentMethod}). Our concierge will contact you
            prior to dispatch or boutique viewing—no online card charge was processed.
          </p>

          <div className="bg-[#F8F4EC] border border-[#3B3028]/10 p-5 space-y-3">
            {confirmedOrder.items.map((item, i) => (
              <div key={i} className="flex justify-between text-[14px]">
                <span>
                  {item.name} × {item.quantity} ({item.selectedSize})
                </span>
                <span className="font-semibold tabular-nums">
                  {formatInr(item.priceInr * item.quantity)}
                </span>
              </div>
            ))}
            <div className="pt-3 border-t border-[#3B3028]/12 flex justify-between font-bold text-[16px] text-[#3B3028]">
              <span>Reserved Total (incl. 3% GST)</span>
              <span className="tabular-nums">{formatInr(confirmedOrder.totalInr)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/account"
              className="bg-[#3B3028] text-[#F8F4EC] font-semibold text-[14px] px-6 py-3 hover:bg-[#8C6B3F] transition-colors"
            >
              View in Order History
            </Link>
            <Link
              to="/shop"
              className="border border-[#3B3028]/25 text-[#3B3028] font-semibold text-[14px] px-6 py-3 hover:bg-[#F8F4EC] transition-colors"
            >
              Continue Exploring
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <PageMeta
        title="Checkout & Order Reservation"
        description="Complete your Suvarna Atelier jewellery order details, insured shipping address, and reservation method."
      />

      <div className="border-b border-[#3B3028]/12 pb-6 mb-8 flex items-center justify-between">
        <div>
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
            Insured Concierge Checkout
          </span>
          <h1 className="mt-1.5 text-[#3B3028]">Checkout</h1>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-[13px] text-[#6E5D50]">
          <Lock className="w-4 h-4 text-[#8C6B3F]" />
          <span>Protected Checkout Interface</span>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#3B3028]/12 p-10 text-center space-y-4">
          <h3>Your bag is empty</h3>
          <p className="text-[14.5px] text-[#6E5D50]">
            Add a fine jewellery creation to proceed with checkout.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] px-7 py-3"
          >
            Browse Jewellery
          </Link>
        </div>
      ) : (
        <form onSubmit={handlePlaceReservation} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Form */}
          <div className="lg:col-span-7 space-y-8">
            {/* Customer & Shipping */}
            <section className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-8 space-y-4">
              <h3 className="m-0">1. Patron &amp; Delivery Address</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-medium mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-medium mb-1">Mobile Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1">6-Digit Pincode *</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium mb-1">Street Address *</label>
                <input
                  type="text"
                  required
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-medium mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[13px] font-medium mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
                  />
                </div>
              </div>
            </section>

            {/* Delivery Information */}
            <section className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-8 space-y-4">
              <h3 className="m-0">2. Delivery Preference</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('insured-courier')}
                  className={`p-4 border text-left transition-colors ${
                    deliveryMethod === 'insured-courier'
                      ? 'border-[#D4AF37] bg-[#F8F4EC]'
                      : 'border-[#3B3028]/15'
                  }`}
                >
                  <div className="font-semibold text-[14.5px]">Armored Insured Courier</div>
                  <div className="text-[12.5px] text-[#6E5D50] mt-1">
                    Complimentary 100% transit-insured delivery with OTP &amp; ID verification.
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('boutique-pickup')}
                  className={`p-4 border text-left transition-colors ${
                    deliveryMethod === 'boutique-pickup'
                      ? 'border-[#D4AF37] bg-[#F8F4EC]'
                      : 'border-[#3B3028]/15'
                  }`}
                >
                  <div className="font-semibold text-[14.5px]">Flagship Boutique Viewing</div>
                  <div className="text-[12.5px] text-[#6E5D50] mt-1">
                    Try and collect your reserved pieces in person at your nearest salon.
                  </div>
                </button>
              </div>
            </section>

            {/* Payment Method Selection */}
            <section className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-8 space-y-4">
              <h3 className="m-0">3. Payment &amp; Settlement Method</h3>
              <div className="space-y-3">
                <label className="flex items-start gap-3 p-4 border border-[#3B3028]/15 cursor-pointer hover:border-[#D4AF37]">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'boutique-reserve'}
                    onChange={() => setPaymentMethod('boutique-reserve')}
                    className="mt-1 accent-[#3B3028]"
                  />
                  <div>
                    <div className="font-semibold text-[14.5px]">
                      Reserve Order &amp; Settle at Boutique
                    </div>
                    <div className="text-[13px] text-[#6E5D50]">
                      Hold selected creations for 48 hours and settle via card, RTGS, or gold
                      exchange in salon.
                    </div>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 border border-[#3B3028]/15 cursor-pointer hover:border-[#D4AF37]">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'bank-wire'}
                    onChange={() => setPaymentMethod('bank-wire')}
                    className="mt-1 accent-[#3B3028]"
                  />
                  <div>
                    <div className="font-semibold text-[14.5px]">
                      NEFT / RTGS Bank Transfer Request
                    </div>
                    <div className="text-[13px] text-[#6E5D50]">
                      Record your order request to receive proforma GST invoice and verified bank
                      wire instructions.
                    </div>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 border border-[#3B3028]/15 cursor-pointer hover:border-[#D4AF37]">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'gateway'}
                    onChange={() => setPaymentMethod('gateway')}
                    className="mt-1 accent-[#3B3028]"
                  />
                  <div>
                    <div className="font-semibold text-[14.5px]">
                      Online Card / UPI Gateway (Requires Merchant Integration)
                    </div>
                    <div className="text-[13px] text-[#6E5D50] flex items-start gap-1.5 mt-0.5">
                      <Info className="w-4 h-4 text-[#8C6B3F] shrink-0 mt-0.5" />
                      <span>
                        Live online card processing is disabled until merchant payment gateway
                        credentials and server webhooks are configured.
                      </span>
                    </div>
                  </div>
                </label>
              </div>
            </section>
          </div>

          {/* Right Order Summary & Coupon */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-8 space-y-5">
              <h3 className="m-0">Order Summary</h3>

              <div className="divide-y divide-[#3B3028]/10">
                {cart.map((item, idx) => {
                  const product = PRODUCTS.find((p) => p.id === item.productId);
                  if (!product) return null;
                  return (
                    <div key={idx} className="py-3 flex justify-between gap-3 text-[13.5px]">
                      <div>
                        <div className="font-semibold text-[#3B3028]">{product.name}</div>
                        <div className="text-[12px] text-[#6E5D50]">
                          Qty {item.quantity} · {item.selectedSize} · {item.selectedFinish}
                        </div>
                      </div>
                      <div className="font-semibold text-[#3B3028] tabular-nums shrink-0">
                        {formatInr(product.priceInr * item.quantity)}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Coupon */}
              <div className="pt-2 border-t border-[#3B3028]/10">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Privilege code (e.g. SUVARNA5)"
                    className="flex-1 bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2 text-[13.5px]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 border border-[#3B3028]/25 bg-[#FFFFFF] text-[13px] font-semibold hover:border-[#D4AF37]"
                  >
                    Apply
                  </button>
                </div>
                {appliedCoupon && (
                  <p className="text-[12px] text-[#8C6B3F] font-medium mt-1.5">
                    Applied {appliedCoupon} ({Math.round(discountRate * 100)}% privilege savings)
                  </p>
                )}
              </div>

              {/* Totals */}
              <div className="space-y-2 text-[14px] pt-3 border-t border-[#3B3028]/12">
                <div className="flex justify-between text-[#6E5D50]">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-[#3B3028]">{formatInr(cartSubtotal)}</span>
                </div>
                {discountInr > 0 && (
                  <div className="flex justify-between text-[#8C6B3F]">
                    <span>Privilege Savings</span>
                    <span className="tabular-nums">-{formatInr(discountInr)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#6E5D50]">
                  <span>Jewellery GST (3%)</span>
                  <span className="tabular-nums text-[#3B3028]">{formatInr(gstInr)}</span>
                </div>
                <div className="flex justify-between text-[#6E5D50]">
                  <span>Insured Delivery</span>
                  <span className="text-[#8C6B3F] font-semibold">Complimentary</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#3B3028]/12 text-[17px] font-bold text-[#3B3028]">
                  <span>Total Payable</span>
                  <span className="tabular-nums">{formatInr(totalInr)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#D4AF37] text-[#3B3028] font-semibold text-[14.5px] py-3.5 px-6 hover:bg-[#C19B26] transition-colors"
              >
                Confirm Order Reservation
              </button>

              <p className="text-[12px] text-[#6E5D50] flex items-center gap-2 m-0">
                <ShieldCheck className="w-4 h-4 text-[#8C6B3F] shrink-0" />
                <span>
                  Online payment gateways are not simulated; reservation details save directly to
                  your order history.
                </span>
              </p>
            </div>
          </aside>
        </form>
      )}
    </main>
  );
}

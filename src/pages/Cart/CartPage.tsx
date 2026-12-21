import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS, formatInr } from '../../data/products';
import { JewelleryImage } from '../../components/JewelleryImage/JewelleryImage';
import { PageMeta } from '../../components/SEO/PageMeta';

export function CartPage() {
  const { cart, cartSubtotal, updateCartQuantity, removeFromCart } = useStore();
  const gst = Math.round(cartSubtotal * 0.03);
  const grandTotal = cartSubtotal + gst;

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <PageMeta
        title="Shopping Bag"
        description="Review your selected Suvarna Atelier gold and diamond jewellery pieces, GST breakdown, and insured delivery."
      />

      <div className="border-b border-[#3B3028]/12 pb-6 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
            Order Summary
          </span>
          <h1 className="mt-1.5 text-[#3B3028]">Your Shopping Bag</h1>
        </div>
        <Link
          to="/shop"
          className="text-[13.5px] font-semibold text-[#8C6B3F] hover:text-[#3B3028]"
        >
          Continue Shopping
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#3B3028]/12 p-12 text-center space-y-4">
          <ShoppingBag className="w-8 h-8 text-[#8C6B3F] mx-auto" />
          <h3>Your shopping bag is empty</h3>
          <p className="text-[14.5px] text-[#6E5D50] max-w-md mx-auto">
            Browse our BIS hallmarked gold and certified diamond collections to add pieces to your
            bag.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] px-7 py-3 hover:bg-[#C19B26] transition-colors"
          >
            Shop All Jewellery
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-8 bg-[#FFFFFF] border border-[#3B3028]/12 divide-y divide-[#3B3028]/10">
            {cart.map((item, idx) => {
              const product = PRODUCTS.find((p) => p.id === item.productId);
              if (!product) return null;

              return (
                <div
                  key={`${item.productId}-${item.selectedSize}-${item.selectedFinish}-${idx}`}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="w-full sm:w-28 aspect-[4/3] sm:aspect-square bg-[#F8F4EC] overflow-hidden border border-[#3B3028]/10 shrink-0"
                  >
                    <JewelleryImage
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-3">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="text-[11.5px] uppercase tracking-wider text-[#8C6B3F] font-semibold">
                          {product.collection} · {product.purity}
                        </div>
                        <Link
                          to={`/product/${product.slug}`}
                          className="text-[16px] font-semibold text-[#3B3028] hover:text-[#8C6B3F]"
                        >
                          {product.name}
                        </Link>
                        <div className="text-[13px] text-[#6E5D50] mt-1">
                          Size: {item.selectedSize} · Finish: {item.selectedFinish}
                          {item.engraving ? ` · Engraving: "${item.engraving}"` : ''}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(idx)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#6E5D50] hover:text-[#3B3028] p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-[#3B3028]/20">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(idx, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 flex items-center justify-center hover:bg-[#F8F4EC]"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3.5 text-[14px] font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(idx, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-9 h-9 flex items-center justify-center hover:bg-[#F8F4EC]"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <div className="text-[16px] font-bold text-[#3B3028] tabular-nums">
                          {formatInr(product.priceInr * item.quantity)}
                        </div>
                        <div className="text-[12px] text-[#6E5D50] tabular-nums">
                          {product.weightGrams} g unit weight
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary Box */}
          <aside className="lg:col-span-4 bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-7 space-y-5">
            <h3 className="m-0">Price Breakdown</h3>

            <div className="space-y-2.5 text-[14px] border-b border-[#3B3028]/12 pb-4">
              <div className="flex justify-between text-[#6E5D50]">
                <span>Jewellery Subtotal</span>
                <span className="text-[#3B3028] font-medium tabular-nums">
                  {formatInr(cartSubtotal)}
                </span>
              </div>
              <div className="flex justify-between text-[#6E5D50]">
                <span>Applicable Jewellery GST (3%)</span>
                <span className="text-[#3B3028] font-medium tabular-nums">{formatInr(gst)}</span>
              </div>
              <div className="flex justify-between text-[#6E5D50]">
                <span>Armored Insured Shipping</span>
                <span className="text-[#8C6B3F] font-semibold">Complimentary</span>
              </div>
            </div>

            <div className="flex justify-between items-center text-[17px] font-bold text-[#3B3028]">
              <span>Estimated Total</span>
              <span className="tabular-nums">{formatInr(grandTotal)}</span>
            </div>

            <Link
              to="/checkout"
              className="w-full bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] py-3.5 px-5 hover:bg-[#C19B26] transition-colors inline-flex items-center justify-center gap-2"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <p className="text-[12px] text-[#6E5D50] flex items-center gap-2 m-0">
              <ShieldCheck className="w-4 h-4 text-[#8C6B3F] shrink-0" />
              <span>Every parcel ships with tamper-evident seals and BIS/IGI certificates.</span>
            </p>
          </aside>
        </div>
      )}
    </main>
  );
}

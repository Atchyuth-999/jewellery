import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShieldCheck, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS, formatInr } from '../../data/products';
import { JewelleryImage } from '../JewelleryImage/JewelleryImage';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    if (isCartOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const gst = Math.round(cartSubtotal * 0.03);
  const grandTotal = cartSubtotal + gst;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#3B3028]/50 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag drawer"
      onClick={() => setIsCartOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-[#FFFFFF] h-full flex flex-col shadow-2xl border-l border-[#3B3028]/15"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#3B3028]/12 bg-[#F8F4EC] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#8C6B3F]" />
            <h4 className="text-[17px] font-semibold text-[#3B3028] m-0">Your Shopping Bag</h4>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="p-2 text-[#3B3028] hover:text-[#8C6B3F] min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5 divide-y divide-[#3B3028]/10">
          {cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#F8F4EC] flex items-center justify-center border border-[#D4AF37]/40">
                <ShoppingBag className="w-6 h-6 text-[#8C6B3F]" />
              </div>
              <div>
                <p className="text-[15px] font-semibold text-[#3B3028]">Your bag is currently empty</p>
                <p className="text-[13.5px] text-[#6E5D50] mt-1">
                  Explore our BIS hallmarked gold, certified diamonds, and bridal collections.
                </p>
              </div>
              <Link
                to="/shop"
                onClick={() => setIsCartOpen(false)}
                className="inline-block bg-[#D4AF37] text-[#3B3028] font-semibold text-[13.5px] px-6 py-2.5 hover:bg-[#C19B26] transition-colors"
              >
                Explore Jewellery
              </Link>
            </div>
          ) : (
            cart.map((item, idx) => {
              const product = PRODUCTS.find((p) => p.id === item.productId);
              if (!product) return null;

              return (
                <div
                  key={`${item.productId}-${item.selectedSize}-${item.selectedFinish}-${idx}`}
                  className="py-4 first:pt-0 flex gap-4"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={() => setIsCartOpen(false)}
                    className="w-20 h-20 bg-[#F8F4EC] shrink-0 overflow-hidden border border-[#3B3028]/10"
                  >
                    <JewelleryImage
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/product/${product.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="text-[14px] font-semibold text-[#3B3028] hover:text-[#8C6B3F] leading-snug"
                      >
                        {product.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeFromCart(idx)}
                        aria-label={`Remove ${product.name}`}
                        className="text-[#6E5D50] hover:text-[#3B3028] p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-[12px] text-[#6E5D50] mt-0.5">
                      {item.selectedSize} · {item.selectedFinish}
                    </p>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#3B3028]/20">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(idx, item.quantity - 1)}
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#3B3028] hover:bg-[#F8F4EC]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-[13px] font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(idx, item.quantity + 1)}
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center text-[#3B3028] hover:bg-[#F8F4EC]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-[14px] font-semibold text-[#3B3028] tabular-nums">
                        {formatInr(product.priceInr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Totals */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#3B3028]/12 bg-[#F8F4EC] space-y-4">
            <div className="space-y-1.5 text-[13.5px]">
              <div className="flex justify-between text-[#6E5D50]">
                <span>Subtotal</span>
                <span className="tabular-nums text-[#3B3028]">{formatInr(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#6E5D50]">
                <span>Jewellery GST (3%)</span>
                <span className="tabular-nums text-[#3B3028]">{formatInr(gst)}</span>
              </div>
              <div className="flex justify-between text-[#6E5D50]">
                <span>Armored Insured Delivery</span>
                <span className="text-[#8C6B3F] font-medium">Complimentary</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#3B3028]/12 text-[15px] font-bold text-[#3B3028]">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatInr(grandTotal)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/cart"
                onClick={() => setIsCartOpen(false)}
                className="py-3 px-4 text-center border border-[#3B3028]/25 bg-[#FFFFFF] text-[#3B3028] text-[13.5px] font-semibold hover:bg-[#F8F4EC] transition-colors"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="py-3 px-4 text-center bg-[#D4AF37] text-[#3B3028] text-[13.5px] font-semibold hover:bg-[#C19B26] transition-colors"
              >
                Checkout
              </Link>
            </div>

            <p className="text-[11.5px] text-[#6E5D50] flex items-center justify-center gap-1.5 m-0">
              <ShieldCheck className="w-3.5 h-3.5 text-[#8C6B3F]" />
              <span>100% Insured Transit · BIS 916 & IGI Certified</span>
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

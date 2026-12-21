import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Star, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatInr } from '../../data/products';
import { JewelleryImage } from '../JewelleryImage/JewelleryImage';

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart, toggleWishlist, isWishlisted } =
    useStore();
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedFinish, setSelectedFinish] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedSize(quickViewProduct.availableSizes[0] || 'Standard');
      setSelectedFinish(quickViewProduct.customizableFinishes[0] || quickViewProduct.metal);
    }
  }, [quickViewProduct]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    if (quickViewProduct) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  const wishlisted = isWishlisted(quickViewProduct.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#3B3028]/55 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${quickViewProduct.name}`}
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        className="bg-[#FFFFFF] border border-[#3B3028]/15 max-w-4xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-2 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Image */}
        <div className="bg-[#F8F4EC] aspect-[4/3] md:aspect-auto md:min-h-[420px]">
          <JewelleryImage
            src={quickViewProduct.images[0]}
            alt={quickViewProduct.name}
            fallbackTitle={quickViewProduct.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Details */}
        <div className="p-6 sm:p-8 flex flex-col justify-between gap-5 relative">
          <button
            type="button"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
            className="absolute top-4 right-4 p-2 text-[#3B3028] hover:text-[#8C6B3F] min-h-[40px] min-w-[40px] flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>

          <div>
            <div className="text-[12px] uppercase tracking-[0.1em] text-[#8C6B3F] font-semibold">
              {quickViewProduct.collection} · {quickViewProduct.purity}
            </div>
            <h3 className="mt-1.5 text-[#3B3028] pr-8">{quickViewProduct.name}</h3>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-xl font-bold text-[#3B3028] tabular-nums">
                {formatInr(quickViewProduct.priceInr)}
              </span>
              <span className="text-[13px] text-[#6E5D50] inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount})
              </span>
            </div>

            <p className="text-[14px] text-[#3B3028]/85 mt-3 leading-relaxed">
              {quickViewProduct.description}
            </p>

            {/* Specs */}
            <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-[#3B3028]/10 text-[13px]">
              <div>
                <span className="text-[#6E5D50] block text-[11.5px] uppercase tracking-wider">
                  Metal Weight
                </span>
                <span className="font-semibold text-[#3B3028] tabular-nums">
                  {quickViewProduct.weightGrams} g ({quickViewProduct.metal})
                </span>
              </div>
              <div>
                <span className="text-[#6E5D50] block text-[11.5px] uppercase tracking-wider">
                  Certification
                </span>
                <span className="font-semibold text-[#3B3028]">
                  {quickViewProduct.certificate || 'BIS 916 Verified'}
                </span>
              </div>
            </div>

            {/* Selectors */}
            <div className="mt-5 space-y-3">
              <div>
                <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#3B3028] mb-1.5">
                  Size / Fit
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.availableSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-[12.5px] font-medium border transition-colors ${
                        selectedSize === size
                          ? 'bg-[#3B3028] text-[#F8F4EC] border-[#3B3028]'
                          : 'bg-[#FFFFFF] text-[#3B3028] border-[#3B3028]/20 hover:border-[#D4AF37]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold uppercase tracking-wider text-[#3B3028] mb-1.5">
                  Gold Tone / Finish
                </label>
                <div className="flex flex-wrap gap-2">
                  {quickViewProduct.customizableFinishes.map((finish) => (
                    <button
                      key={finish}
                      type="button"
                      onClick={() => setSelectedFinish(finish)}
                      className={`px-3 py-1.5 text-[12.5px] font-medium border transition-colors ${
                        selectedFinish === finish
                          ? 'bg-[#F8F4EC] text-[#3B3028] border-[#D4AF37] font-semibold'
                          : 'bg-[#FFFFFF] text-[#3B3028] border-[#3B3028]/20 hover:border-[#D4AF37]'
                      }`}
                    >
                      {finish}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            <div className="flex items-stretch gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToCart({
                    productId: quickViewProduct.id,
                    quantity: 1,
                    selectedSize: selectedSize || quickViewProduct.availableSizes[0],
                    selectedFinish: selectedFinish || quickViewProduct.customizableFinishes[0],
                  });
                  setQuickViewProduct(null);
                }}
                className="flex-1 bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] py-3 px-5 hover:bg-[#C19B26] transition-colors inline-flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Shopping Bag</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id)}
                aria-label="Toggle wishlist"
                className="px-3.5 border border-[#3B3028]/20 hover:border-[#D4AF37] flex items-center justify-center"
              >
                <Heart
                  className={`w-4 h-4 ${
                    wishlisted ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-[#3B3028]'
                  }`}
                />
              </button>
            </div>

            <Link
              to={`/product/${quickViewProduct.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="block w-full text-center py-2.5 text-[13px] font-semibold text-[#8C6B3F] hover:text-[#3B3028] border border-[#3B3028]/12 hover:bg-[#F8F4EC] transition-colors"
            >
              View Full Product Specifications
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

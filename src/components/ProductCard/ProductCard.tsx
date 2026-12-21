import { Link } from 'react-router-dom';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../../types/jewellery';
import { formatInr } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { JewelleryImage } from '../JewelleryImage/JewelleryImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addToCart({
      productId: product.id,
      quantity: 1,
      selectedSize: product.availableSizes[0] || 'Standard',
      selectedFinish: product.customizableFinishes[0] || product.metal,
    });
  };

  return (
    <article className="group bg-[#FFFFFF] border border-[#3B3028]/10 flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4AF37]/60">
      {/* Image Stage (~70% card emphasis) */}
      <div className="relative aspect-[4/3] overflow-hidden bg-[#F8F4EC]">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <JewelleryImage
            src={product.images[0]}
            alt={product.name}
            fallbackTitle={product.name}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        </Link>

        {/* Quiet Single Text Kicker (Max 1, Zero Pill Cluster) */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#FFFFFF]/95 text-[#3B3028] px-2.5 py-1 text-[11px] font-semibold tracking-[0.08em] uppercase border border-[#3B3028]/10">
            {product.badge}
          </span>
        )}

        {/* Top-Right Wishlist Toggle */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 w-9 h-9 flex items-center justify-center border transition-colors ${
            wishlisted
              ? 'bg-[#3B3028] text-[#D4AF37] border-[#3B3028]'
              : 'bg-[#FFFFFF]/95 text-[#3B3028] border-[#3B3028]/15 hover:border-[#D4AF37] hover:text-[#8C6B3F]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#D4AF37]' : ''}`} />
        </button>

        {/* Bottom Hover Quick-View Affordance */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-center opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="w-full bg-[#FFFFFF]/95 text-[#3B3028] border border-[#3B3028]/15 py-2 px-3 text-[12.5px] font-semibold tracking-wide inline-flex items-center justify-center gap-1.5 hover:bg-[#F8F4EC] hover:border-[#D4AF37] transition-colors"
          >
            <Eye className="w-3.5 h-3.5 text-[#8C6B3F]" />
            <span>Quick View</span>
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center gap-1.5 text-[11.5px] uppercase tracking-[0.08em] text-[#8C6B3F] font-medium">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.purity}</span>
          </div>

          <Link to={`/product/${product.slug}`} className="block mt-1.5">
            <h4 className="text-[16px] font-semibold text-[#3B3028] leading-[1.35] group-hover:text-[#8C6B3F] transition-colors line-clamp-2">
              {product.name}
            </h4>
          </Link>

          <p className="text-[13px] text-[#6E5D50] mt-1 line-clamp-1">{product.subtitle}</p>
        </div>

        <div className="pt-3 border-t border-[#3B3028]/8 flex items-center justify-between gap-3">
          <div>
            <div className="text-[16px] font-semibold text-[#3B3028] tabular-nums">
              {formatInr(product.priceInr)}
            </div>
            <div className="text-[11.5px] text-[#6E5D50] tabular-nums">
              {product.weightGrams} g · {product.availability}
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="px-3.5 py-2 bg-[#D4AF37] text-[#3B3028] text-[12.5px] font-semibold hover:bg-[#C19B26] transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}

import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { PRODUCTS, formatInr } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { JewelleryImage } from '../../components/JewelleryImage/JewelleryImage';
import { PageMeta } from '../../components/SEO/PageMeta';

export function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <PageMeta
        title="Your Saved Wishlist"
        description="Review your saved Suvarna Atelier fine jewellery creations and add them to your shopping bag."
      />

      <div className="border-b border-[#3B3028]/12 pb-6 mb-8 flex items-end justify-between gap-4">
        <div>
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
            Curated Favourites
          </span>
          <h1 className="mt-1.5 text-[#3B3028]">Your Wishlist</h1>
        </div>
        <span className="text-[14px] text-[#6E5D50] tabular-nums">
          {savedProducts.length} {savedProducts.length === 1 ? 'creation' : 'creations'}
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#3B3028]/12 p-12 text-center space-y-4">
          <Heart className="w-8 h-8 text-[#8C6B3F] mx-auto" />
          <h3>Your wishlist is empty</h3>
          <p className="text-[14.5px] text-[#6E5D50] max-w-md mx-auto">
            Save your favourite gold, diamond, and bridal pieces while exploring our collections.
          </p>
          <Link
            to="/shop"
            className="inline-block bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] px-7 py-3 hover:bg-[#C19B26] transition-colors"
          >
            Explore Fine Jewellery
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((product) => (
            <article
              key={product.id}
              className="bg-[#FFFFFF] border border-[#3B3028]/12 flex flex-col justify-between"
            >
              <div>
                <Link
                  to={`/product/${product.slug}`}
                  className="block aspect-[4/3] bg-[#F8F4EC] overflow-hidden"
                >
                  <JewelleryImage
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </Link>
                <div className="p-5">
                  <div className="text-[11.5px] uppercase tracking-wider text-[#8C6B3F] font-medium">
                    {product.collection} · {product.purity}
                  </div>
                  <Link to={`/product/${product.slug}`} className="block mt-1">
                    <h4 className="text-[16px] text-[#3B3028] hover:text-[#8C6B3F]">
                      {product.name}
                    </h4>
                  </Link>
                  <div className="text-[16px] font-bold text-[#3B3028] mt-2 tabular-nums">
                    {formatInr(product.priceInr)}
                  </div>
                </div>
              </div>

              <div className="px-5 pb-5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      productId: product.id,
                      quantity: 1,
                      selectedSize: product.availableSizes[0] || 'Standard',
                      selectedFinish: product.customizableFinishes[0] || product.metal,
                    })
                  }
                  className="flex-1 bg-[#D4AF37] text-[#3B3028] font-semibold text-[13px] py-2.5 px-3 hover:bg-[#C19B26] transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Move to Bag</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="p-2.5 border border-[#3B3028]/20 text-[#6E5D50] hover:text-[#3B3028] hover:border-[#3B3028]"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

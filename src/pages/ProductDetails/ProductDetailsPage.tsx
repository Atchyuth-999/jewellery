import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { PRODUCTS, formatInr } from '../../data/products';
import { useStore } from '../../context/StoreContext';
import { JewelleryImage } from '../../components/JewelleryImage/JewelleryImage';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { PageMeta } from '../../components/SEO/PageMeta';

export function ProductDetailsPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const {
    addToCart,
    toggleWishlist,
    isWishlisted,
    recordRecentlyViewed,
    recentlyViewed,
    notify,
  } = useStore();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.slug === slug) || PRODUCTS[0],
    [slug]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.availableSizes[0] || 'Standard');
  const [selectedFinish, setSelectedFinish] = useState(
    product.customizableFinishes[0] || product.metal
  );
  const [engraving, setEngraving] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [deliveryResult, setDeliveryResult] = useState<string | null>(null);
  const [customReviews, setCustomReviews] = useState(product.reviews);
  const [reviewName, setReviewName] = useState('');
  const [reviewCity, setReviewCity] = useState('');
  const [reviewComment, setReviewComment] = useState('');

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedSize(product.availableSizes[0] || 'Standard');
    setSelectedFinish(product.customizableFinishes[0] || product.metal);
    setEngraving('');
    setQuantity(1);
    setDeliveryResult(null);
    setCustomReviews(product.reviews);
    recordRecentlyViewed(product.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product, recordRecentlyViewed]);

  const wishlisted = isWishlisted(product.id);

  const relatedProducts = useMemo(
    () =>
      PRODUCTS.filter(
        (p) =>
          p.id !== product.id &&
          (p.category === product.category || p.collection === product.collection)
      ).slice(0, 4),
    [product]
  );

  const recentProducts = useMemo(
    () =>
      recentlyViewed
        .filter((id) => id !== product.id)
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .slice(0, 4),
    [recentlyViewed, product.id]
  );

  const handleCheckDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(pincode.trim())) {
      setDeliveryResult('Please enter a valid 6-digit Indian pincode.');
      return;
    }
    const leadDays = product.availability === 'Made to Order' ? '12–15 business days' : '3–5 business days';
    setDeliveryResult(
      `Complimentary armored & 100% insured delivery available to ${pincode} in ${leadDays}.`
    );
  };

  const handleBuyNow = () => {
    addToCart(
      {
        productId: product.id,
        quantity,
        selectedSize,
        selectedFinish,
        engraving: engraving.trim() || undefined,
      },
      false
    );
    navigate('/checkout');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) {
      notify('Please enter your name and review notes.', 'error');
      return;
    }
    setCustomReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        author: reviewName.trim(),
        city: reviewCity.trim() || 'India',
        rating: 5,
        date: 'Just now',
        title: 'Patron Review',
        comment: reviewComment.trim(),
        verified: true,
      },
      ...prev,
    ]);
    setReviewName('');
    setReviewCity('');
    setReviewComment('');
    notify('Thank you for sharing your review.', 'success');
  };

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <PageMeta title={product.name} description={product.description} />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-[13px] text-[#6E5D50] mb-6 flex items-center gap-2 flex-wrap">
        <Link to="/" className="hover:text-[#3B3028]">
          Home
        </Link>
        <span>/</span>
        <Link to="/shop" className="hover:text-[#3B3028]">
          Shop Jewellery
        </Link>
        <span>/</span>
        <span className="text-[#3B3028] font-medium">{product.name}</span>
      </nav>

      {/* Main Contiguous Product Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left: Multi-Angle Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="group aspect-[4/3] bg-[#FFFFFF] border border-[#3B3028]/12 overflow-hidden">
            <JewelleryImage
              src={product.images[activeImageIdx] || product.images[0]}
              alt={`${product.name} view ${activeImageIdx + 1}`}
              loading="eager"
              fallbackTitle={product.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          <div
            className={`grid gap-3 ${
              product.images.length === 2 ? 'grid-cols-2 max-w-md' : 'grid-cols-3'
            }`}
          >
            {product.images.map((img, idx) => (
              <button
                key={img + idx}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                className={`aspect-[4/3] overflow-hidden border transition-colors ${
                  activeImageIdx === idx
                    ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]'
                    : 'border-[#3B3028]/12 opacity-80 hover:opacity-100'
                }`}
              >
                <JewelleryImage
                  src={img}
                  alt={`${product.name} thumbnail ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Contiguous Purchase & Specification Module */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#FFFFFF] border border-[#3B3028]/12 p-6 sm:p-8 space-y-5">
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#8C6B3F]">
                {product.collection} · {product.category}
              </div>
              <h1 className="mt-2 text-[#3B3028]">{product.name}</h1>
              <p className="text-[14px] text-[#6E5D50] mt-1">{product.subtitle}</p>

              <div className="flex items-center justify-between gap-4 mt-4 pt-4 border-t border-[#3B3028]/10">
                <div>
                  <div className="text-2xl font-bold text-[#3B3028] tabular-nums">
                    {formatInr(product.priceInr)}
                  </div>
                  <div className="text-[12px] text-[#6E5D50]">
                    Inclusive of making charges · 3% GST calculated at checkout
                  </div>
                </div>
                <div className="inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#3B3028] tabular-nums">
                  <Star className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="text-[#6E5D50] font-normal">({product.reviewCount})</span>
                </div>
              </div>
            </div>

            <p className="text-[14.5px] text-[#3B3028]/90 leading-relaxed">{product.description}</p>

            {/* Specifications Table */}
            <div className="bg-[#F8F4EC] border border-[#3B3028]/10 p-4 grid grid-cols-2 gap-3 text-[13px]">
              <div>
                <span className="text-[#6E5D50] block text-[11.5px] uppercase tracking-wider">
                  Metal &amp; Purity
                </span>
                <span className="font-semibold text-[#3B3028]">
                  {product.metal} · {product.purity}
                </span>
              </div>
              <div>
                <span className="text-[#6E5D50] block text-[11.5px] uppercase tracking-wider">
                  Verified Weight
                </span>
                <span className="font-semibold text-[#3B3028] tabular-nums">
                  {product.weightGrams} grams
                </span>
              </div>
              {product.diamondCarat && (
                <div>
                  <span className="text-[#6E5D50] block text-[11.5px] uppercase tracking-wider">
                    Diamond Weight
                  </span>
                  <span className="font-semibold text-[#3B3028]">{product.diamondCarat}</span>
                </div>
              )}
              {product.diamondClarity && (
                <div>
                  <span className="text-[#6E5D50] block text-[11.5px] uppercase tracking-wider">
                    Clarity &amp; Color
                  </span>
                  <span className="font-semibold text-[#3B3028]">{product.diamondClarity}</span>
                </div>
              )}
              <div>
                <span className="text-[#6E5D50] block text-[11.5px] uppercase tracking-wider">
                  Certification
                </span>
                <span className="font-semibold text-[#3B3028]">
                  {product.certificate || 'BIS 916 HUID'}
                </span>
              </div>
              <div>
                <span className="text-[#6E5D50] block text-[11.5px] uppercase tracking-wider">
                  Availability
                </span>
                <span className="font-semibold text-[#8C6B3F]">{product.availability}</span>
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <label className="block text-[12.5px] font-semibold uppercase tracking-wider text-[#3B3028] mb-2">
                Select Size / Length
              </label>
              <div className="flex flex-wrap gap-2">
                {product.availableSizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3.5 py-2 text-[13px] font-medium border transition-colors ${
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

            {/* Finish Customization */}
            <div>
              <label className="block text-[12.5px] font-semibold uppercase tracking-wider text-[#3B3028] mb-2">
                Finish / Metal Tone
              </label>
              <div className="flex flex-wrap gap-2">
                {product.customizableFinishes.map((finish) => (
                  <button
                    key={finish}
                    type="button"
                    onClick={() => setSelectedFinish(finish)}
                    className={`px-3.5 py-2 text-[13px] font-medium border transition-colors ${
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

            {/* Optional Custom Engraving */}
            <div>
              <label
                htmlFor="engraving-input"
                className="block text-[12.5px] font-semibold uppercase tracking-wider text-[#3B3028] mb-1.5"
              >
                Complimentary Engraving Note (Optional)
              </label>
              <input
                id="engraving-input"
                type="text"
                maxLength={24}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="Initials or milestone date (max 24 characters)"
                className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[13.5px] text-[#3B3028] placeholder:text-[#6E5D50] focus:border-[#D4AF37] focus:outline-none"
              />
            </div>

            {/* Quantity & Primary Actions */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#3B3028]/20 bg-[#FFFFFF]">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-11 flex items-center justify-center hover:bg-[#F8F4EC]"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 text-[14px] font-semibold tabular-nums">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-11 flex items-center justify-center hover:bg-[#F8F4EC]"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addToCart({
                      productId: product.id,
                      quantity,
                      selectedSize,
                      selectedFinish,
                      engraving: engraving.trim() || undefined,
                    })
                  }
                  className="flex-1 bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] py-3 px-5 hover:bg-[#C19B26] transition-colors inline-flex items-center justify-center gap-2 min-h-[44px]"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Save to wishlist"
                  className="w-11 h-11 border border-[#3B3028]/20 flex items-center justify-center hover:border-[#D4AF37]"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      wishlisted ? 'fill-[#D4AF37] text-[#D4AF37]' : 'text-[#3B3028]'
                    }`}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full bg-[#3B3028] text-[#F8F4EC] font-semibold text-[14px] py-3 px-5 hover:bg-[#8C6B3F] transition-colors min-h-[44px]"
              >
                Buy Now — Proceed to Checkout
              </button>
            </div>

            {/* Delivery Availability Checker */}
            <div className="pt-4 border-t border-[#3B3028]/10">
              <form onSubmit={handleCheckDelivery} className="space-y-2">
                <label
                  htmlFor="pincode-check"
                  className="text-[12.5px] font-semibold text-[#3B3028] inline-flex items-center gap-1.5"
                >
                  <Truck className="w-4 h-4 text-[#8C6B3F]" />
                  <span>Check Insured Delivery Availability</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="pincode-check"
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="Enter 6-digit pincode (e.g. 400001)"
                    className="flex-1 bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2 text-[13.5px] text-[#3B3028]"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 border border-[#3B3028]/25 bg-[#FFFFFF] text-[13px] font-semibold text-[#3B3028] hover:border-[#D4AF37]"
                  >
                    Check
                  </button>
                </div>
              </form>
              {deliveryResult && (
                <p className="text-[12.5px] text-[#8C6B3F] font-medium mt-2">{deliveryResult}</p>
              )}
              <p className="text-[12px] text-[#6E5D50] mt-3 inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#8C6B3F]" />
                <span>{product.craftsmanshipNote}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="mt-16 pt-12 border-t border-[#3B3028]/12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-5">
          <h3>Patron Reviews ({customReviews.length})</h3>
          {customReviews.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#3B3028]/10 p-6 text-[14px] text-[#6E5D50]">
              Be the first patron to share your experience with the {product.name}.
            </div>
          ) : (
            <div className="space-y-4">
              {customReviews.map((rev) => (
                <article
                  key={rev.id}
                  className="bg-[#FFFFFF] border border-[#3B3028]/10 p-5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-[14.5px] text-[#3B3028]">{rev.title}</div>
                    <div className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#3B3028]">
                      <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
                      <span>{rev.rating}.0</span>
                    </div>
                  </div>
                  <p className="text-[14px] text-[#3B3028]/85">{rev.comment}</p>
                  <div className="text-[12px] text-[#6E5D50] flex items-center gap-2">
                    <span>
                      {rev.author} · {rev.city}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{rev.date}</span>
                    {rev.verified && (
                      <span className="inline-flex items-center gap-1 text-[#8C6B3F] font-medium">
                        <CheckCircle2 className="w-3 h-3" /> Verified Patron
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-5">
          <form
            onSubmit={handleAddReview}
            className="bg-[#FFFFFF] border border-[#3B3028]/10 p-6 space-y-4"
          >
            <h4 className="m-0">Share Your Patron Review</h4>
            <div>
              <label className="block text-[12.5px] font-medium text-[#3B3028] mb-1">
                Your Name
              </label>
              <input
                type="text"
                value={reviewName}
                onChange={(e) => setReviewName(e.target.value)}
                className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12.5px] font-medium text-[#3B3028] mb-1">City</label>
              <input
                type="text"
                value={reviewCity}
                onChange={(e) => setReviewCity(e.target.value)}
                className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
              />
            </div>
            <div>
              <label className="block text-[12.5px] font-medium text-[#3B3028] mb-1">
                Your Experience
              </label>
              <textarea
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                className="w-full bg-[#F8F4EC] border border-[#3B3028]/20 px-3.5 py-2.5 text-[14px]"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[#3B3028] text-[#F8F4EC] font-semibold text-[13.5px] py-3 hover:bg-[#8C6B3F] transition-colors"
            >
              Submit Review
            </button>
          </form>
        </div>
      </section>

      {/* Related Products */}
      <section className="mt-16 pt-12 border-t border-[#3B3028]/12">
        <h2 className="mb-8 text-[#3B3028]">Complementary Creations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#3B3028]/12">
          <h3 className="mb-6 text-[#3B3028]">Recently Viewed</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import {
  CATEGORY_TILES,
  FEATURED_COLLECTIONS,
  GALLERY_LOOKBOOK,
  TESTIMONIALS,
} from '../../data/categories';
import { PRODUCTS, VERIFIED_IMAGES } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { JewelleryImage } from '../../components/JewelleryImage/JewelleryImage';
import { PageMeta } from '../../components/SEO/PageMeta';
import { useStore } from '../../context/StoreContext';

export function HomePage() {
  const { notify } = useStore();
  const [showcaseTab, setShowcaseTab] = useState<'bestsellers' | 'new'>('bestsellers');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const showcaseProducts = useMemo(() => {
    if (showcaseTab === 'new') {
      return PRODUCTS.filter(
        (p) => p.badge === 'New Arrival' || p.badge === 'Limited Edition'
      ).slice(0, 4);
    }
    return PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  }, [showcaseTab]);

  const goldHighlights = useMemo(
    () => PRODUCTS.filter((p) => p.isGoldCollection).slice(0, 3),
    []
  );

  const diamondHighlights = useMemo(
    () => PRODUCTS.filter((p) => p.isDiamondCollection).slice(0, 3),
    []
  );

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      notify('Please enter a valid email address.', 'error');
      return;
    }
    notify('Subscribed to Suvarna Atelier private previews.', 'success');
    setNewsletterEmail('');
  };

  return (
    <main>
      <PageMeta
        title="Fine Gold, Certified Diamonds & Bridal Jewellery"
        description="Explore Suvarna Atelier — BIS 916 hallmarked 22K gold jewellery, IGI & GIA certified diamond solitaires, and heirloom Indian bridal collections."
      />

      {/* 1. Full-Width Luxury Hero Banner */}
      <section className="relative bg-[#3B3028] text-[#F8F4EC] overflow-hidden">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[540px] lg:min-h-[600px]">
          {/* Editorial Copy Left */}
          <div className="lg:col-span-5 flex flex-col justify-center px-5 sm:px-8 lg:px-12 py-12 lg:py-16 z-10">
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Rivaah &amp; Atelier Collections
            </span>
            <h1 className="mt-4 text-[#F8F4EC]">
              Heirloom Gold &amp; Certified Diamonds, Crafted with Timeless Poise
            </h1>
            <p className="mt-4 text-[15px] text-[#F8F4EC]/85 leading-relaxed max-w-md">
              From hand-chased 22K temple nakshi harams to GIA-certified natural diamond solitaires,
              every Suvarna creation celebrates enduring Indian craftsmanship.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/shop"
                className="bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] px-7 py-3.5 hover:bg-[#C19B26] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/bridal"
                className="border border-[#F8F4EC]/40 text-[#F8F4EC] font-semibold text-[14px] px-7 py-3.5 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
              >
                Explore Collections
              </Link>
            </div>

            {/* Quiet Trust Metrics Row */}
            <div className="mt-10 pt-6 border-t border-[#F8F4EC]/15 grid grid-cols-3 gap-4 text-[12.5px]">
              <div>
                <div className="font-semibold text-[#D4AF37]">BIS 916 HUID</div>
                <div className="text-[#F8F4EC]/75 mt-0.5">Hallmarked Gold</div>
              </div>
              <div>
                <div className="font-semibold text-[#D4AF37]">IGI &amp; GIA</div>
                <div className="text-[#F8F4EC]/75 mt-0.5">Certified Diamonds</div>
              </div>
              <div>
                <div className="font-semibold text-[#D4AF37]">100% Value</div>
                <div className="text-[#F8F4EC]/75 mt-0.5">Lifetime Exchange</div>
              </div>
            </div>
          </div>

          {/* Right Editorial Photography */}
          <div className="lg:col-span-7 relative min-h-[340px] lg:min-h-full">
            <JewelleryImage
              src={VERIFIED_IMAGES.bridalDisplay}
              alt="Suvarna Atelier heirloom 22K gold and bridal necklace suite"
              loading="eager"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-[#3B3028] to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* 2. Featured Jewellery Collections */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
              Signature Houses
            </span>
            <h2 className="mt-1.5 text-[#3B3028]">Curated Collections</h2>
          </div>
          <Link
            to="/shop"
            className="text-[13.5px] font-semibold text-[#8C6B3F] hover:text-[#3B3028] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <span>View Complete Catalogue</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {FEATURED_COLLECTIONS.map((col) => (
            <Link
              key={col.id}
              to={col.route}
              className="group bg-[#FFFFFF] border border-[#3B3028]/10 overflow-hidden flex flex-col hover:border-[#D4AF37]/70 transition-colors"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#F8F4EC]">
                <JewelleryImage
                  src={col.image}
                  alt={col.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8C6B3F]">
                    {col.name}
                  </div>
                  <h4 className="mt-1.5 text-[#3B3028] group-hover:text-[#8C6B3F] transition-colors">
                    {col.tagline}
                  </h4>
                  <p className="mt-2 text-[14px] text-[#6E5D50] leading-relaxed">
                    {col.description}
                  </p>
                </div>
                <div className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#3B3028] group-hover:text-[#8C6B3F]">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Shop by Category */}
      <section className="bg-[#FFFFFF] border-y border-[#3B3028]/10 py-14 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
              Explore By Silhouette
            </span>
            <h2 className="mt-1.5 text-[#3B3028]">Shop by Category</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
            {CATEGORY_TILES.map((cat) => (
              <Link
                key={cat.id}
                to={`/shop?category=${encodeURIComponent(cat.filterCategory)}`}
                className="group bg-[#F8F4EC] border border-[#3B3028]/10 overflow-hidden flex flex-col hover:border-[#D4AF37] transition-colors"
              >
                <div className="aspect-square overflow-hidden">
                  <JewelleryImage
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5 text-center">
                  <h5 className="text-[14.5px] font-semibold text-[#3B3028] group-hover:text-[#8C6B3F]">
                    {cat.title}
                  </h5>
                  <p className="text-[12px] text-[#6E5D50] mt-0.5 line-clamp-1">{cat.caption}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Best-Selling Jewellery & New Arrivals (Tabbed Showcase) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
              Patron Favourites
            </span>
            <h2 className="mt-1.5 text-[#3B3028]">
              {showcaseTab === 'bestsellers' ? 'Best-Selling Creations' : 'New Arrivals'}
            </h2>
          </div>

          <div className="inline-flex border border-[#3B3028]/15 bg-[#FFFFFF] p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setShowcaseTab('bestsellers')}
              className={`px-4 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                showcaseTab === 'bestsellers'
                  ? 'bg-[#3B3028] text-[#F8F4EC]'
                  : 'text-[#3B3028] hover:text-[#8C6B3F]'
              }`}
            >
              Best Sellers
            </button>
            <button
              type="button"
              onClick={() => setShowcaseTab('new')}
              className={`px-4 py-2 text-[13px] font-semibold transition-colors whitespace-nowrap ${
                showcaseTab === 'new'
                  ? 'bg-[#3B3028] text-[#F8F4EC]'
                  : 'text-[#3B3028] hover:text-[#8C6B3F]'
              }`}
            >
              New Arrivals
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {showcaseProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Bridal Jewellery Spotlight */}
      <section className="bg-[#3B3028] text-[#F8F4EC]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 min-h-[340px] lg:min-h-[480px]">
            <JewelleryImage
              src={VERIFIED_IMAGES.indianBridePortrait2}
              alt="Indian bride wearing Suvarna Rivaah 22K gold heritage necklaces"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 px-6 sm:px-10 lg:px-14 py-12 lg:py-16 flex flex-col justify-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Rivaah Bridal Heritage
            </span>
            <h2 className="mt-2 text-[#F8F4EC]">
              Adornments Worthy of Your Wedding Vows
            </h2>
            <p className="mt-4 text-[15px] text-[#F8F4EC]/85 leading-relaxed max-w-lg">
              Every regional Indian bridal tradition carries its own poetry—from South Indian
              Chola temple nakshi chokers to Jaipur meenakari kadas and North Indian uncut polki
              rani haars. Experience bespoke trousseau styling at our private bridal salons.
            </p>
            <div className="mt-7 flex flex-wrap gap-3.5">
              <Link
                to="/bridal"
                className="bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] px-6 py-3 hover:bg-[#C19B26] transition-colors inline-flex items-center gap-2"
              >
                <span>Explore Bridal Collection</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/stores"
                className="border border-[#F8F4EC]/35 text-[#F8F4EC] font-semibold text-[14px] px-6 py-3 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
              >
                Book Bridal Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Gold & Diamond Curated Highlights */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-16">
        {/* Gold Jewellery Row */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
                BIS 916 Hallmarked
              </span>
              <h2 className="mt-1 text-[#3B3028]">22K Gold Jewellery Collection</h2>
            </div>
            <Link
              to="/gold-jewellery"
              className="text-[13.5px] font-semibold text-[#8C6B3F] hover:text-[#3B3028] inline-flex items-center gap-1.5"
            >
              <span>Shop All Gold</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {goldHighlights.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        {/* Diamond Jewellery Row */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
                IGI &amp; GIA Certified Natural Diamonds
              </span>
              <h2 className="mt-1 text-[#3B3028]">Diamond &amp; Solitaire Collection</h2>
            </div>
            <Link
              to="/diamond-jewellery"
              className="text-[13.5px] font-semibold text-[#8C6B3F] hover:text-[#3B3028] inline-flex items-center gap-1.5"
            >
              <span>Shop All Diamonds</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {diamondHighlights.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Exclusive Craftsmanship & Luxury Brand Story */}
      <section className="bg-[#FFFFFF] border-y border-[#3B3028]/10 py-14 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden border border-[#3B3028]/10">
              <JewelleryImage
                src={VERIFIED_IMAGES.goldsmithCrafting}
                alt="Master goldsmith hand-finishing a 22K gold pendant at Suvarna Atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
                The Suvarna Atelier Standard
              </span>
              <h2 className="mt-2 text-[#3B3028]">
                Three Generations of Karigar Mastery &amp; Certified Purity
              </h2>
              <p className="mt-3 text-[15px] text-[#6E5D50] leading-relaxed">
                Every creation begins on hand-painted gouache sheets before our master karigars
                shape 22K gold and micro-pavé 18K diamond settings. Nothing leaves our workshop
                without independent karatmeter assaying and laser-inscribed certification.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div className="p-4 bg-[#F8F4EC] border border-[#3B3028]/10">
                <ShieldCheck className="w-5 h-5 text-[#8C6B3F]" />
                <h5 className="mt-2.5 text-[14.5px] font-semibold text-[#3B3028]">
                  BIS 916 HUID
                </h5>
                <p className="text-[12.5px] text-[#6E5D50] mt-1">
                  Every gold piece laser-hallmarked for verifiable purity.
                </p>
              </div>
              <div className="p-4 bg-[#F8F4EC] border border-[#3B3028]/10">
                <Sparkles className="w-5 h-5 text-[#8C6B3F]" />
                <h5 className="mt-2.5 text-[14.5px] font-semibold text-[#3B3028]">
                  Natural Diamonds
                </h5>
                <p className="text-[12.5px] text-[#6E5D50] mt-1">
                  Kimberley-compliant VVS-EF diamonds graded by IGI &amp; GIA.
                </p>
              </div>
              <div className="p-4 bg-[#F8F4EC] border border-[#3B3028]/10">
                <Award className="w-5 h-5 text-[#8C6B3F]" />
                <h5 className="mt-2.5 text-[14.5px] font-semibold text-[#3B3028]">
                  Lifetime Care
                </h5>
                <p className="text-[12.5px] text-[#6E5D50] mt-1">
                  Annual ultrasonic polishing &amp; 100% value gold exchange.
                </p>
              </div>
            </div>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-[#3B3028] hover:text-[#8C6B3F] pt-1"
            >
              <span>Read Our Heritage Story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Customer Testimonials (Adjacent to Craftsmanship Proof) */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
            Patron Stories
          </span>
          <h2 className="mt-1.5 text-[#3B3028]">Cherished Across Milestones</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <blockquote
              key={t.id}
              className="bg-[#FFFFFF] border border-[#3B3028]/10 p-6 sm:p-7 flex flex-col justify-between m-0"
            >
              <p className="text-[14.5px] text-[#3B3028]/90 leading-relaxed">“{t.quote}”</p>
              <footer className="mt-5 pt-4 border-t border-[#3B3028]/10">
                <div className="text-[14px] font-semibold text-[#3B3028]">{t.name}</div>
                <div className="text-[12.5px] text-[#6E5D50]">
                  {t.role} · {t.location}
                </div>
                <div className="text-[12px] text-[#8C6B3F] font-medium mt-1 inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{t.piece}</span>
                </div>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* 9. Promotional Heritage Exchange Banner */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pb-14">
        <div className="bg-[#3B3028] text-[#F8F4EC] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-[#D4AF37]/30">
          <div className="lg:col-span-8">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#D4AF37]">
              Transparent Gold Exchange Program
            </span>
            <h3 className="mt-2 text-[#F8F4EC]">
              Refresh Family Gold with Zero Purity Deduction Across All Boutiques
            </h3>
            <p className="mt-2.5 text-[14.5px] text-[#F8F4EC]/80 max-w-2xl">
              Bring your pre-owned gold jewellery to any Suvarna Atelier salon for XRF purity
              testing in your presence and receive 100% prevailing 22K gold exchange value toward
              our latest bridal or diamond collections.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              to="/stores"
              className="bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] px-7 py-3.5 hover:bg-[#C19B26] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Locate Nearest Salon</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. Editorial Lookbook Gallery + Newsletter */}
      <section className="bg-[#FFFFFF] border-t border-[#3B3028]/10 py-14 lg:py-20">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
                @SuvarnaAtelier
              </span>
              <h2 className="mt-1 text-[#3B3028]">The Atelier Lookbook</h2>
            </div>
            <Link
              to="/shop"
              className="text-[13.5px] font-semibold text-[#8C6B3F] hover:text-[#3B3028]"
            >
              Shop Featured Looks
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {GALLERY_LOOKBOOK.map((item) => (
              <Link
                key={item.id}
                to={item.link}
                className="group relative aspect-[3/4] overflow-hidden bg-[#F8F4EC] border border-[#3B3028]/10"
              >
                <JewelleryImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#3B3028]/85 via-[#3B3028]/45 to-transparent text-[#F8F4EC]">
                  <div className="text-[11px] uppercase tracking-[0.12em] text-[#D4AF37]">
                    {item.collection}
                  </div>
                  <div className="text-[14px] font-semibold mt-0.5">{item.title}</div>
                </div>
              </Link>
            ))}
          </div>

          {/* Newsletter Invitation Strip */}
          <div className="mt-14 pt-12 border-t border-[#3B3028]/12 max-w-2xl mx-auto text-center">
            <h3 className="text-[#3B3028]">Receive Private Trunk Show Invitations</h3>
            <p className="text-[14.5px] text-[#6E5D50] mt-2">
              Be the first to preview seasonal bridal edits and bespoke diamond arrivals.
            </p>
            <form
              onSubmit={handleNewsletter}
              className="mt-5 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address for private invitations"
                className="flex-1 bg-[#F8F4EC] border border-[#3B3028]/20 px-4 py-3 text-[14px] text-[#3B3028] placeholder:text-[#6E5D50] focus:border-[#D4AF37] focus:outline-none"
              />
              <button
                type="submit"
                className="bg-[#3B3028] text-[#F8F4EC] font-semibold text-[14px] px-7 py-3 hover:bg-[#8C6B3F] transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

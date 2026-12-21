import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, VERIFIED_IMAGES } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { JewelleryImage } from '../../components/JewelleryImage/JewelleryImage';
import { PageMeta } from '../../components/SEO/PageMeta';

export function BridalPage() {
  const bridalSets = PRODUCTS.filter(
    (p) => p.category === 'Bridal Sets' || p.subCategory.includes('Bridal')
  );
  const templeGold = PRODUCTS.filter((p) => p.collection === 'Mandira Temple Gold');
  const weddingBangles = PRODUCTS.filter((p) => p.category === 'Bangles & Bracelets' && p.isBridalCollection);
  const engagementRings = PRODUCTS.filter((p) => p.category === 'Rings' && p.isBridalCollection);

  return (
    <main>
      <PageMeta
        title="Rivaah Bridal Jewellery Collection"
        description="Explore Suvarna Atelier's heirloom bridal harams, temple gold sets, meenakari wedding bangles, and GIA engagement solitaires."
      />

      {/* Bridal Hero */}
      <section className="bg-[#3B3028] text-[#F8F4EC]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[460px]">
          <div className="lg:col-span-6 px-5 sm:px-8 lg:px-12 py-12 lg:py-16 flex flex-col justify-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Rivaah by Suvarna Atelier
            </span>
            <h1 className="mt-3 text-[#F8F4EC]">
              Crafted for Every Sacred Ritual &amp; Wedding Chapter
            </h1>
            <p className="mt-4 text-[15px] text-[#F8F4EC]/85 leading-relaxed max-w-lg">
              Whether your ceremony calls for antique Chola temple nakshi, Jaipur meenakari kadas,
              or luminous uncut polki rani haars, our bridal trousseau specialists tailor each
              ensemble to your heritage attire.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#bridal-sets"
                className="bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] px-6 py-3 hover:bg-[#C19B26] transition-colors"
              >
                Explore Bridal Sets
              </a>
              <Link
                to="/stores"
                className="border border-[#F8F4EC]/40 text-[#F8F4EC] font-semibold text-[14px] px-6 py-3 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
              >
                Visit Bridal Salon
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 min-h-[320px]">
            <JewelleryImage
              src={VERIFIED_IMAGES.bridalJewelryExchange}
              alt="Indian bride adorned in heritage gold bridal jewellery"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Section 1: Traditional Bridal Sets */}
      <section id="bridal-sets" className="scroll-mt-32 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="mb-8">
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
            Heirloom Suites
          </span>
          <h2 className="mt-1 text-[#3B3028]">Bridal Necklaces &amp; Traditional Sets</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bridalSets.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Section 2: Temple Gold */}
      <section id="temple-gold" className="scroll-mt-32 bg-[#FFFFFF] border-y border-[#3B3028]/10 py-14">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
              Mandira Temple Gold
            </span>
            <h2 className="mt-1 text-[#3B3028]">Temple Jewellery &amp; Nakshi Artistry</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {templeGold.slice(0, 3).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Wedding Bangles & Engagement Rings */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-14">
        <div id="wedding-bangles" className="scroll-mt-32">
          <div className="mb-8">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
              Mehendi &amp; Muhurat
            </span>
            <h2 className="mt-1 text-[#3B3028]">Wedding Bangles &amp; Kadas</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {weddingBangles.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>

        <div id="engagement-rings" className="scroll-mt-32">
          <div className="mb-8">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
              Atelier Solitaire
            </span>
            <h2 className="mt-1 text-[#3B3028]">Engagement Rings &amp; Couple Bands</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {engagementRings.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Wedding Inspiration Split */}
      <section className="bg-[#FFFFFF] border-t border-[#3B3028]/10 py-14">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 aspect-[4/3] overflow-hidden border border-[#3B3028]/10">
            <JewelleryImage
              src={VERIFIED_IMAGES.bridalMangalsutraCeremony}
              alt="Sacred Indian bridal mangalsutra and heritage gold trousseau styling"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
              Private Trousseau Consultation
            </span>
            <h2 className="text-[#3B3028]">Design Your Wedding Trousseau in Person</h2>
            <p className="text-[15px] text-[#6E5D50] leading-relaxed">
              Bring swatches of your wedding saree or lehenga to any Suvarna Atelier flagship salon.
              Our bridal stylists curate matching necklaces, jhumkas, and kadas with custom sizing
              and antique or bright gold finishes.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] px-6 py-3 hover:bg-[#C19B26] transition-colors"
            >
              <span>Schedule a Bridal Appointment</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

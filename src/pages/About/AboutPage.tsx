import { Link } from 'react-router-dom';
import { Award, Gem, Scale, ShieldCheck } from 'lucide-react';
import { VERIFIED_IMAGES } from '../../data/products';
import { JewelleryImage } from '../../components/JewelleryImage/JewelleryImage';
import { PageMeta } from '../../components/SEO/PageMeta';

export function AboutPage() {
  return (
    <main>
      <PageMeta
        title="About Suvarna Atelier — Heritage & Craftsmanship"
        description="Learn about Suvarna Atelier's karigar heritage, BIS 916 hallmarking, ethical diamond sourcing, and luxury jewellery manufacturing standards."
      />

      {/* Editorial Hero */}
      <section className="bg-[#3B3028] text-[#F8F4EC]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-5 sm:px-8 lg:px-12 py-14 lg:py-20 flex flex-col justify-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Est. 1978 · Kukatpally, Hyderabad
            </span>
            <h1 className="mt-3 text-[#F8F4EC]">
              Where Heritage Karigari Meets Contemporary Precision
            </h1>
            <p className="mt-4 text-[15px] text-[#F8F4EC]/85 leading-relaxed max-w-lg">
              Founded as a family goldsmith atelier, Suvarna exists to preserve regional Indian
              jewellery techniques—from temple nakshi sculpting to Jaipur meenakari—while upholding
              international gemological transparency.
            </p>
          </div>
          <div className="lg:col-span-6 min-h-[320px]">
            <JewelleryImage
              src={VERIFIED_IMAGES.jewellerWorkingSilver}
              alt="Master artisan crafting fine precious metalwork at Suvarna Atelier"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Philosophy & Values */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
              Design Heritage
            </span>
            <h2 className="text-[#3B3028]">Every Piece Begins on Paper, Shaped by Hand</h2>
            <p className="text-[15px] text-[#6E5D50] leading-relaxed">
              Before a single gram of 22K gold is cast or hand-beaten, our design studio drafts
              full-scale silhouettes inspired by temple architecture, solar motifs, and celestial
              geometry. Artisans in our Kukatpally, Hyderabad flagship atelier and partner workshops
              spend up to 240 hours chasing, granulating, and stone-setting heirloom creations.
            </p>
            <p className="text-[15px] text-[#6E5D50] leading-relaxed">
              Unlike mass-produced castings, we burnish every interior backing plate and filigree
              link so contemporary gold medallions, rings, and ceremonial collars drape comfortably
              from morning light to evening celebrations.
            </p>
          </div>

          <div className="lg:col-span-6 aspect-[4/3] overflow-hidden border border-[#3B3028]/12 bg-[#FFFFFF]">
            <JewelleryImage
              src="/assets/aistudio/image_2edffd2a.png"
              alt="Suvarna Atelier contemporary sunburst gold pendant necklace, ring, and pearl drop earrings"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 4 Quality Pillars */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-[#FFFFFF] border border-[#3B3028]/10 p-6 space-y-3">
            <ShieldCheck className="w-6 h-6 text-[#8C6B3F]" />
            <h4>100% BIS 916 HUID</h4>
            <p className="text-[14px] text-[#6E5D50]">
              Every gold piece is assay-verified and laser-inscribed with a traceable 6-character BIS
              HUID code.
            </p>
          </div>
          <div className="bg-[#FFFFFF] border border-[#3B3028]/10 p-6 space-y-3">
            <Gem className="w-6 h-6 text-[#8C6B3F]" />
            <h4>GIA &amp; IGI Certified</h4>
            <p className="text-[14px] text-[#6E5D50]">
              Only natural, Kimberley-compliant VVS-EF diamonds graded by independent laboratories.
            </p>
          </div>
          <div className="bg-[#FFFFFF] border border-[#3B3028]/10 p-6 space-y-3">
            <Scale className="w-6 h-6 text-[#8C6B3F]" />
            <h4>Transparent Pricing</h4>
            <p className="text-[14px] text-[#6E5D50]">
              Exact net gold weight, gemstone carat weight, making charges, and 3% GST itemized on
              every invoice.
            </p>
          </div>
          <div className="bg-[#FFFFFF] border border-[#3B3028]/10 p-6 space-y-3">
            <Award className="w-6 h-6 text-[#8C6B3F]" />
            <h4>Lifetime Exchange</h4>
            <p className="text-[14px] text-[#6E5D50]">
              Full prevailing gold-rate exchange across all boutiques plus complimentary annual
              ultrasonic care.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/shop"
            className="inline-block bg-[#D4AF37] text-[#3B3028] font-semibold text-[14px] px-8 py-3.5 hover:bg-[#C19B26] transition-colors"
          >
            Explore Our Collections
          </Link>
        </div>
      </section>
    </main>
  );
}

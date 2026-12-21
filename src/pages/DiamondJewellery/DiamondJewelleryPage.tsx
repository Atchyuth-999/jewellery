import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS, VERIFIED_IMAGES } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { JewelleryImage } from '../../components/JewelleryImage/JewelleryImage';
import { PageMeta } from '../../components/SEO/PageMeta';

const DIAMOND_TABS = [
  'All Diamonds',
  'Rings',
  'Necklaces',
  'Earrings',
  'Bracelets',
  'Solitaire',
  'Everyday',
] as const;

export function DiamondJewelleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const subParam = searchParams.get('sub');
  const activeTab =
    subParam && (DIAMOND_TABS as readonly string[]).includes(subParam) ? subParam : 'All Diamonds';

  const handleTabChange = (tab: string) => {
    if (tab === 'All Diamonds') setSearchParams({});
    else setSearchParams({ sub: tab });
  };

  const diamondProducts = useMemo(() => {
    const base = PRODUCTS.filter((p) => p.isDiamondCollection);
    if (activeTab === 'All Diamonds') return base;
    if (activeTab === 'Rings') return base.filter((p) => p.category === 'Rings');
    if (activeTab === 'Necklaces') return base.filter((p) => p.category === 'Necklaces');
    if (activeTab === 'Earrings') return base.filter((p) => p.category === 'Earrings');
    if (activeTab === 'Bracelets') return base.filter((p) => p.category === 'Bangles & Bracelets');
    if (activeTab === 'Solitaire') return base.filter((p) => p.diamondType === 'Certified Solitaire');
    if (activeTab === 'Everyday') return base.filter((p) => p.occasion === 'Everyday');
    return base;
  }, [activeTab]);

  return (
    <main>
      <PageMeta
        title="IGI & GIA Certified Diamond Jewellery"
        description="Discover natural VVS-EF diamond necklaces, solitaire engagement rings, pavé earrings, and tennis bracelets at Suvarna Atelier."
      />

      {/* Editorial Hero */}
      <section className="bg-[#3B3028] text-[#F8F4EC]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-5 sm:px-8 lg:px-12 py-12 lg:py-16 flex flex-col justify-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Nakshatra Lumina &amp; Atelier Solitaire
            </span>
            <h1 className="mt-3 text-[#F8F4EC]">Certified Natural Diamond Jewellery</h1>
            <p className="mt-4 text-[15px] text-[#F8F4EC]/85 leading-relaxed max-w-lg">
              Hand-selected conflict-free natural diamonds graded VVS1-VVS2 in E-F color, set in
              18K gold and 950 platinum for unmatched optical brilliance.
            </p>
          </div>
          <div className="lg:col-span-6 min-h-[280px] lg:min-h-[380px]">
            <JewelleryImage
              src={VERIFIED_IMAGES.diamondSetBrown}
              alt="IGI certified diamond collar necklace and drop earrings set"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Filter & Grid */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#3B3028]/12 mb-8">
          {DIAMOND_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => handleTabChange(tab)}
              className={`px-4 py-2 text-[13px] font-semibold border transition-colors whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-[#3B3028] text-[#F8F4EC] border-[#3B3028]'
                  : 'bg-[#FFFFFF] text-[#3B3028] border-[#3B3028]/15 hover:border-[#D4AF37]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {diamondProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}

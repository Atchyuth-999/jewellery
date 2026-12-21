import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS, VERIFIED_IMAGES } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { JewelleryImage } from '../../components/JewelleryImage/JewelleryImage';
import { PageMeta } from '../../components/SEO/PageMeta';

const GOLD_TABS = [
  'All Gold',
  'Necklaces',
  'Chains',
  'Bangles',
  'Bracelets',
  'Rings',
  'Earrings',
  'Traditional Temple',
  'Contemporary',
] as const;

export function GoldJewelleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const subParam = searchParams.get('sub');
  const activeTab =
    subParam && (GOLD_TABS as readonly string[]).includes(subParam) ? subParam : 'All Gold';

  const handleTabChange = (tab: string) => {
    if (tab === 'All Gold') setSearchParams({});
    else setSearchParams({ sub: tab });
  };

  const goldProducts = useMemo(() => {
    const base = PRODUCTS.filter((p) => p.isGoldCollection);
    if (activeTab === 'All Gold') return base;
    if (activeTab === 'Necklaces') return base.filter((p) => p.category === 'Necklaces' || p.category === 'Bridal Sets');
    if (activeTab === 'Chains') return base.filter((p) => p.category === 'Chains');
    if (activeTab === 'Bangles') return base.filter((p) => p.subCategory.toLowerCase().includes('bangles'));
    if (activeTab === 'Bracelets') return base.filter((p) => p.subCategory.toLowerCase().includes('bracelet'));
    if (activeTab === 'Rings') return base.filter((p) => p.category === 'Rings');
    if (activeTab === 'Earrings') return base.filter((p) => p.category === 'Earrings');
    if (activeTab === 'Traditional Temple') {
      return base.filter(
        (p) => p.collection === 'Mandira Temple Gold' || p.collection === 'Rivaah Heritage'
      );
    }
    if (activeTab === 'Contemporary') {
      return base.filter((p) => p.occasion === 'Everyday');
    }
    return base;
  }, [activeTab]);

  return (
    <main>
      <PageMeta
        title="22K Gold Jewellery Collection"
        description="Explore BIS 916 hallmarked 22K gold necklaces, sculpted kadas, woven chains, jhumkas, and contemporary gold bracelets at Suvarna Atelier."
      />

      {/* Editorial Banner */}
      <section className="bg-[#3B3028] text-[#F8F4EC]">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 px-5 sm:px-8 lg:px-12 py-12 lg:py-16 flex flex-col justify-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              BIS 916 Hallmarked · 22K Purity
            </span>
            <h1 className="mt-3 text-[#F8F4EC]">The Gold Jewellery Archive</h1>
            <p className="mt-4 text-[15px] text-[#F8F4EC]/85 leading-relaxed max-w-lg">
              From hand-chased temple nakshi harams and antique wedding kadas to supple everyday
              Venetian chains, every piece is verified with a unique 6-digit HUID laser code.
            </p>
          </div>
          <div className="lg:col-span-6 min-h-[280px] lg:min-h-[380px]">
            <JewelleryImage
              src={VERIFIED_IMAGES.goldDisplayStore}
              alt="22K gold jewellery collection display at Suvarna Atelier"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Interactive Sub-Category Filter Strip */}
      <section className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#3B3028]/12 mb-8">
          {GOLD_TABS.map((tab) => (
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
          {goldProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}

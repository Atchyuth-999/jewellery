import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { PageMeta } from '../../components/SEO/PageMeta';
import {
  AvailabilityStatus,
  CollectionName,
  DiamondType,
  JewelleryCategory,
  MetalType,
  OccasionType,
  PurityGrade,
} from '../../types/jewellery';

const CATEGORIES: JewelleryCategory[] = [
  'Necklaces',
  'Rings',
  'Earrings',
  'Bangles & Bracelets',
  'Chains',
  'Bridal Sets',
];

const METALS: MetalType[] = [
  '22K Yellow Gold',
  '18K Yellow Gold',
  '18K Rose Gold',
  '950 Platinum',
];

const PURITIES: PurityGrade[] = ['22K (916)', '18K (750)', '950 Platinum'];

const DIAMOND_TYPES: DiamondType[] = [
  'Natural VVS-EF',
  'Certified Solitaire',
  'Uncut Polki',
  'None',
];

const OCCASIONS: OccasionType[] = ['Bridal', 'Festive', 'Evening', 'Everyday'];

const COLLECTIONS: CollectionName[] = [
  'Rivaah Heritage',
  'Nakshatra Lumina',
  'Mandira Temple Gold',
  'Atelier Solitaire',
];

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: 0, max: Infinity },
  { id: 'under-150k', label: 'Under ₹1,50,000', min: 0, max: 150000 },
  { id: '150k-350k', label: '₹1,50,000 – ₹3,50,000', min: 150000, max: 350000 },
  { id: 'above-350k', label: 'Above ₹3,50,000', min: 350000, max: Infinity },
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState<string>(
    searchParams.get('category') || 'All'
  );
  const [selectedCollection, setSelectedCollection] = useState<string>(
    searchParams.get('collection') || 'All'
  );
  const [selectedMetal, setSelectedMetal] = useState<string>('All');
  const [selectedPurity, setSelectedPurity] = useState<string>('All');
  const [selectedDiamond, setSelectedDiamond] = useState<string>('All');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [selectedAvailability, setSelectedAvailability] = useState<AvailabilityStatus | 'All'>('All');
  const [priceRangeId, setPriceRangeId] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const queryText = searchParams.get('q') || '';

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'All');
    setSelectedCollection(searchParams.get('collection') || 'All');
  }, [searchParams]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const handleCollectionChange = (col: string) => {
    setSelectedCollection(col);
    const next = new URLSearchParams(searchParams);
    if (col === 'All') next.delete('collection');
    else next.set('collection', col);
    setSearchParams(next, { replace: true });
  };

  const clearAllFilters = () => {
    setSelectedCategory('All');
    setSelectedCollection('All');
    setSelectedMetal('All');
    setSelectedPurity('All');
    setSelectedDiamond('All');
    setSelectedOccasion('All');
    setSelectedAvailability('All');
    setPriceRangeId('all');
    setSortBy('featured');
    setSearchParams({});
  };

  const filteredProducts = useMemo(() => {
    const priceBand = PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0];
    const q = queryText.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedCollection !== 'All' && p.collection !== selectedCollection) return false;
      if (selectedMetal !== 'All' && p.metal !== selectedMetal) return false;
      if (selectedPurity !== 'All' && p.purity !== selectedPurity) return false;
      if (selectedDiamond !== 'All' && p.diamondType !== selectedDiamond) return false;
      if (selectedOccasion !== 'All' && p.occasion !== selectedOccasion) return false;
      if (selectedAvailability !== 'All' && p.availability !== selectedAvailability) return false;
      if (p.priceInr < priceBand.min || p.priceInr > priceBand.max) return false;
      if (
        q &&
        !(
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.collection.toLowerCase().includes(q) ||
          p.metal.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.priceInr - b.priceInr);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.priceInr - a.priceInr);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'newest') {
      return [...list].sort((a, b) => (a.badge === 'New Arrival' ? -1 : b.badge === 'New Arrival' ? 1 : 0));
    }
    return list;
  }, [
    selectedCategory,
    selectedCollection,
    selectedMetal,
    selectedPurity,
    selectedDiamond,
    selectedOccasion,
    selectedAvailability,
    priceRangeId,
    sortBy,
    queryText,
  ]);

  const filterPanel = (
    <div className="space-y-6 text-[13.5px]">
      <div className="flex items-center justify-between pb-3 border-b border-[#3B3028]/12">
        <span className="font-semibold uppercase tracking-[0.12em] text-[12px] text-[#3B3028]">
          Refine Selection
        </span>
        <button
          type="button"
          onClick={clearAllFilters}
          className="text-[12px] font-semibold text-[#8C6B3F] hover:text-[#3B3028]"
        >
          Reset All
        </button>
      </div>

      {/* Jewellery Type */}
      <div>
        <h5 className="text-[12.5px] font-semibold uppercase tracking-wider text-[#3B3028] mb-2.5">
          Jewellery Type
        </h5>
        <div className="space-y-1.5">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`block w-full text-left py-1 px-2 transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#3B3028] text-[#F8F4EC] font-medium'
                  : 'text-[#3B3028]/85 hover:bg-[#F8F4EC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h5 className="text-[12.5px] font-semibold uppercase tracking-wider text-[#3B3028] mb-2.5">
          Price Range
        </h5>
        <div className="space-y-1.5">
          {PRICE_RANGES.map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => setPriceRangeId(range.id)}
              className={`block w-full text-left py-1 px-2 transition-colors ${
                priceRangeId === range.id
                  ? 'bg-[#3B3028] text-[#F8F4EC] font-medium'
                  : 'text-[#3B3028]/85 hover:bg-[#F8F4EC]'
              }`}
            >
              {range.label}
            </button>
          ))}
        </div>
      </div>

      {/* Metal */}
      <div>
        <label className="block text-[12.5px] font-semibold uppercase tracking-wider text-[#3B3028] mb-2">
          Metal
        </label>
        <select
          value={selectedMetal}
          onChange={(e) => setSelectedMetal(e.target.value)}
          className="w-full bg-[#FFFFFF] border border-[#3B3028]/20 px-3 py-2 text-[13.5px] text-[#3B3028]"
        >
          <option value="All">All Metals</option>
          {METALS.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* Purity */}
      <div>
        <label className="block text-[12.5px] font-semibold uppercase tracking-wider text-[#3B3028] mb-2">
          Purity Grade
        </label>
        <select
          value={selectedPurity}
          onChange={(e) => setSelectedPurity(e.target.value)}
          className="w-full bg-[#FFFFFF] border border-[#3B3028]/20 px-3 py-2 text-[13.5px] text-[#3B3028]"
        >
          <option value="All">All Purities</option>
          {PURITIES.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>

      {/* Diamond Type */}
      <div>
        <label className="block text-[12.5px] font-semibold uppercase tracking-wider text-[#3B3028] mb-2">
          Diamond &amp; Stone
        </label>
        <select
          value={selectedDiamond}
          onChange={(e) => setSelectedDiamond(e.target.value)}
          className="w-full bg-[#FFFFFF] border border-[#3B3028]/20 px-3 py-2 text-[13.5px] text-[#3B3028]"
        >
          <option value="All">All Stone Types</option>
          {DIAMOND_TYPES.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      {/* Occasion */}
      <div>
        <label className="block text-[12.5px] font-semibold uppercase tracking-wider text-[#3B3028] mb-2">
          Occasion
        </label>
        <select
          value={selectedOccasion}
          onChange={(e) => setSelectedOccasion(e.target.value)}
          className="w-full bg-[#FFFFFF] border border-[#3B3028]/20 px-3 py-2 text-[13.5px] text-[#3B3028]"
        >
          <option value="All">All Occasions</option>
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      </div>

      {/* Collection */}
      <div>
        <label className="block text-[12.5px] font-semibold uppercase tracking-wider text-[#3B3028] mb-2">
          Collection
        </label>
        <select
          value={selectedCollection}
          onChange={(e) => handleCollectionChange(e.target.value)}
          className="w-full bg-[#FFFFFF] border border-[#3B3028]/20 px-3 py-2 text-[13.5px] text-[#3B3028]"
        >
          <option value="All">All Collections</option>
          {COLLECTIONS.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {/* Availability */}
      <div>
        <label className="block text-[12.5px] font-semibold uppercase tracking-wider text-[#3B3028] mb-2">
          Availability
        </label>
        <select
          value={selectedAvailability}
          onChange={(e) =>
            setSelectedAvailability(e.target.value as AvailabilityStatus | 'All')
          }
          className="w-full bg-[#FFFFFF] border border-[#3B3028]/20 px-3 py-2 text-[13.5px] text-[#3B3028]"
        >
          <option value="All">All Availability</option>
          <option value="In Stock">Ready to Ship (In Stock)</option>
          <option value="Made to Order">Made to Order</option>
        </select>
      </div>
    </div>
  );

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <PageMeta
        title="Shop All Fine Jewellery"
        description="Browse Suvarna Atelier's complete collection of 22K gold necklaces, IGI certified diamond rings, jhumkas, bangles, and bridal sets."
      />

      {/* Page Header */}
      <div className="border-b border-[#3B3028]/12 pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
            Curated Fine Jewellery
          </span>
          <h1 className="mt-1.5 text-[#3B3028]">
            {selectedCategory !== 'All'
              ? selectedCategory
              : selectedCollection !== 'All'
                ? selectedCollection
                : 'Shop All Jewellery'}
          </h1>
          {queryText && (
            <p className="text-[14px] text-[#6E5D50] mt-1">
              Showing results matching “{queryText}”
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 border border-[#3B3028]/20 bg-[#FFFFFF] px-4 py-2 text-[13.5px] font-semibold text-[#3B3028]"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#8C6B3F]" />
            <span>Filters</span>
          </button>

          <span className="text-[13px] text-[#6E5D50] tabular-nums">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'creation' : 'creations'}
          </span>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort jewellery"
            className="bg-[#FFFFFF] border border-[#3B3028]/20 px-3.5 py-2 text-[13.5px] text-[#3B3028]"
          >
            <option value="featured">Sort: Curated Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Patron Rating</option>
            <option value="newest">Newest Arrivals</option>
          </select>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3 bg-[#FFFFFF] border border-[#3B3028]/10 p-6 self-start">
          {filterPanel}
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#3B3028]/10 p-12 text-center space-y-4">
              <h3 className="text-[#3B3028]">No matching pieces found</h3>
              <p className="text-[14.5px] text-[#6E5D50] max-w-md mx-auto">
                Adjust or clear one of your active filters to explore our full fine jewellery
                catalogue.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="bg-[#D4AF37] text-[#3B3028] font-semibold text-[13.5px] px-6 py-2.5 hover:bg-[#C19B26] transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden bg-[#3B3028]/50">
          <div className="bg-[#FFFFFF] w-full max-w-xs h-full overflow-y-auto p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="m-0">Filter Jewellery</h4>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-2"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanel}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 w-full bg-[#D4AF37] text-[#3B3028] font-semibold py-3 text-[14px]"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

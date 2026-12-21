import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS, formatInr } from '../../data/products';
import { JewelleryImage } from '../JewelleryImage/JewelleryImage';

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsSearchOpen(false);
    };
    if (isSearchOpen) {
      window.addEventListener('keydown', onKeyDown);
    }
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.metal.toLowerCase().includes(q) ||
        p.subCategory.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#3B3028]/55 backdrop-blur-[1px] flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search jewellery catalogue"
      onClick={() => setIsSearchOpen(false)}
    >
      <div
        className="bg-[#FFFFFF] w-full max-w-2xl border border-[#3B3028]/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#3B3028]/12 bg-[#F8F4EC]">
          <Search className="w-5 h-5 text-[#8C6B3F] shrink-0" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by solitaire, jhumka, 22K gold, bridal haram, or collection..."
            className="flex-1 bg-transparent text-[15px] text-[#3B3028] placeholder:text-[#6E5D50] focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="p-1.5 text-[#3B3028] hover:text-[#8C6B3F]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 max-h-[65vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#8C6B3F]">
              {query.trim() ? `Matching Creations (${matches.length})` : 'Curated Highlights'}
            </span>
            <Link
              to={query.trim() ? `/shop?q=${encodeURIComponent(query.trim())}` : '/shop'}
              onClick={() => setIsSearchOpen(false)}
              className="text-[12.5px] font-semibold text-[#3B3028] hover:text-[#8C6B3F] inline-flex items-center gap-1"
            >
              <span>Browse All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {matches.length === 0 ? (
            <p className="py-8 text-center text-[14px] text-[#6E5D50]">
              No creations found for “{query}”. Try searching for “Gold”, “Solitaire”, “Bangles”, or “Bridal”.
            </p>
          ) : (
            <div className="divide-y divide-[#3B3028]/10">
              {matches.map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.slug}`}
                  onClick={() => setIsSearchOpen(false)}
                  className="py-3 flex items-center gap-4 hover:bg-[#F8F4EC] px-2 -mx-2 transition-colors"
                >
                  <div className="w-14 h-14 bg-[#F8F4EC] shrink-0 overflow-hidden border border-[#3B3028]/10">
                    <JewelleryImage
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[14px] font-semibold text-[#3B3028] truncate">{p.name}</div>
                    <div className="text-[12.5px] text-[#6E5D50] truncate">
                      {p.collection} · {p.purity}
                    </div>
                  </div>
                  <div className="text-[14px] font-semibold text-[#3B3028] tabular-nums shrink-0">
                    {formatInr(p.priceInr)}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

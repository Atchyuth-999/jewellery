import { useMemo, useState } from 'react';
import { Clock, ExternalLink, Mail, MapPin, Phone, Search } from 'lucide-react';
import { STORE_LOCATIONS } from '../../data/stores';
import { StoreLocation } from '../../types/jewellery';
import { BoutiqueMap } from '../../components/Maps/BoutiqueMap';
import { PageMeta } from '../../components/SEO/PageMeta';

export function StoreLocatorPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('All Cities');
  const [selectedStore, setSelectedStore] = useState<StoreLocation>(STORE_LOCATIONS[0]);

  const cities = useMemo(
    () => ['All Cities', ...Array.from(new Set(STORE_LOCATIONS.map((s) => s.city)))],
    []
  );

  const filteredStores = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return STORE_LOCATIONS.filter((store) => {
      if (selectedCity !== 'All Cities' && store.city !== selectedCity) return false;
      if (
        q &&
        !(
          store.name.toLowerCase().includes(q) ||
          store.city.toLowerCase().includes(q) ||
          store.region.toLowerCase().includes(q) ||
          store.addressLabel.toLowerCase().includes(q)
        )
      ) {
        return false;
      }
      return true;
    });
  }, [searchQuery, selectedCity]);

  const activeStore = filteredStores.find((s) => s.id === selectedStore.id) || filteredStores[0] || STORE_LOCATIONS[0];

  return (
    <main className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <PageMeta
        title="Boutique & Store Locator"
        description="Find Suvarna Atelier jewellery salons across Mumbai, New Delhi, Bengaluru, Hyderabad, Chennai, and Jaipur with interactive Google Maps directions."
      />

      <div className="border-b border-[#3B3028]/12 pb-6 mb-8">
        <span className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#8C6B3F]">
          Pan-India Salons
        </span>
        <h1 className="mt-1.5 text-[#3B3028]">Suvarna Atelier Store Locator</h1>
        <p className="mt-2 text-[14.5px] text-[#6E5D50] max-w-2xl">
          Visit our salons for private bridal styling, GIA solitaire viewing, and XRF gold purity
          testing. Store addresses and contact numbers below are configurable showroom placeholders.
        </p>
      </div>

      {/* Search & City Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#8C6B3F] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by city, area, or pincode..."
            aria-label="Search boutique locations"
            className="w-full bg-[#FFFFFF] border border-[#3B3028]/20 pl-10 pr-4 py-2.5 text-[14px] text-[#3B3028]"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {cities.map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => setSelectedCity(city)}
              className={`px-4 py-2 text-[13px] font-semibold border transition-colors whitespace-nowrap ${
                selectedCity === city
                  ? 'bg-[#3B3028] text-[#F8F4EC] border-[#3B3028]'
                  : 'bg-[#FFFFFF] text-[#3B3028] border-[#3B3028]/15 hover:border-[#D4AF37]'
              }`}
            >
              {city}
            </button>
          ))}
        </div>
      </div>

      {/* Map + Store List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Store Cards */}
        <div className="lg:col-span-5 space-y-4 max-h-[600px] overflow-y-auto pr-1">
          {filteredStores.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#3B3028]/12 p-8 text-center text-[#6E5D50]">
              No boutiques match your search. Clear filters to view all cities.
            </div>
          ) : (
            filteredStores.map((store) => {
              const isSelected = store.id === activeStore.id;
              return (
                <article
                  key={store.id}
                  onClick={() => setSelectedStore(store)}
                  className={`bg-[#FFFFFF] border p-5 cursor-pointer transition-colors space-y-3 ${
                    isSelected
                      ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]'
                      : 'border-[#3B3028]/12 hover:border-[#D4AF37]/60'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-[11.5px] font-semibold uppercase tracking-wider text-[#8C6B3F]">
                        {store.city} · {store.region}
                      </div>
                      <h4 className="mt-0.5 text-[#3B3028]">{store.name}</h4>
                    </div>
                    {store.isFlagship && (
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#3B3028] bg-[#F8F4EC] px-2 py-0.5 border border-[#D4AF37]/40 shrink-0">
                        Flagship
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 text-[13.5px] text-[#3B3028]/85">
                    <a
                      href={store.mapQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-start gap-2 hover:text-[#8C6B3F] underline decoration-[#3B3028]/25"
                    >
                      <MapPin className="w-4 h-4 text-[#8C6B3F] shrink-0 mt-0.5" />
                      <span>{store.addressLabel}</span>
                    </a>

                    <a
                      href={store.phoneHref}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 hover:text-[#8C6B3F]"
                    >
                      <Phone className="w-4 h-4 text-[#8C6B3F] shrink-0" />
                      <span>{store.phoneDisplay}</span>
                    </a>

                    <a
                      href={`mailto:${store.email}`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-2 hover:text-[#8C6B3F]"
                    >
                      <Mail className="w-4 h-4 text-[#8C6B3F] shrink-0" />
                      <span>{store.email}</span>
                    </a>

                    <div className="flex items-center gap-2 text-[#6E5D50]">
                      <Clock className="w-4 h-4 text-[#8C6B3F] shrink-0" />
                      <span>{store.hours}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-3 border-t border-[#3B3028]/10">
                    <span className="text-[12px] text-[#6E5D50]">{store.services.join(' · ')}</span>
                    <a
                      href={store.mapQuery}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 bg-[#D4AF37] text-[#3B3028] font-semibold text-[12.5px] px-3.5 py-2 hover:bg-[#C19B26] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })
          )}
        </div>

        {/* Interactive Google Map */}
        <div className="lg:col-span-7">
          <BoutiqueMap
            stores={filteredStores.length > 0 ? filteredStores : STORE_LOCATIONS}
            selectedStore={activeStore}
            onSelectStore={setSelectedStore}
            heightClass="h-[540px]"
          />
        </div>
      </div>
    </main>
  );
}

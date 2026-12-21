import { useCallback, useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { StoreLocation } from '../../types/jewellery';

interface BoutiqueMapProps {
  stores: StoreLocation[];
  selectedStore: StoreLocation;
  onSelectStore: (store: StoreLocation) => void;
  heightClass?: string;
}

function MapViewportSync({ center, zoom }: { center: { lat: number; lng: number }; zoom: number }) {
  const map = useMap();

  useEffect(() => {
    if (map) {
      map.panTo(center);
      map.setZoom(zoom);
    }
  }, [map, center.lat, center.lng, zoom]);

  return null;
}

function StoreMarker({
  store,
  isSelected,
  onSelect,
}: {
  store: StoreLocation;
  isSelected: boolean;
  onSelect: (store: StoreLocation) => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [showInfo, setShowInfo] = useState(isSelected);

  useEffect(() => {
    setShowInfo(isSelected);
  }, [isSelected]);

  const handleClose = useCallback(() => {
    setShowInfo(false);
  }, []);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={store.coordinates}
        title={store.name}
        zIndex={isSelected ? 1000 : 1}
        onClick={() => {
          onSelect(store);
          setShowInfo(true);
        }}
      >
        <Pin
          background={isSelected ? '#D4AF37' : '#3B3028'}
          borderColor={isSelected ? '#3B3028' : '#D4AF37'}
          glyphColor={isSelected ? '#3B3028' : '#F8F4EC'}
        />
      </AdvancedMarker>

      {showInfo && marker && (
        <InfoWindow anchor={marker} pixelOffset={[0, -4]} onCloseClick={handleClose}>
          <div className="p-1 max-w-[240px] text-[#3B3028]">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8C6B3F]">
              {store.city}
            </div>
            <div className="text-[13.5px] font-bold mt-0.5 leading-snug">{store.name}</div>
            <p className="text-[12px] text-[#6E5D50] mt-1 leading-snug">{store.addressLabel}</p>
            <div className="mt-2 flex items-center gap-3 text-[12px] font-semibold">
              <a
                href={store.mapQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8C6B3F] hover:underline inline-flex items-center gap-1"
              >
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

export function BoutiqueMap({
  stores,
  selectedStore,
  onSelectStore,
  heightClass = 'h-[440px]',
}: BoutiqueMapProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  if (!apiKey) {
    return (
      <div
        className={`${heightClass} w-full bg-[#F8F4EC] border border-[#3B3028]/15 flex flex-col items-center justify-center p-8 text-center`}
      >
        <MapPin className="w-8 h-8 text-[#8C6B3F] mb-3" />
        <h4 className="text-[#3B3028]">Interactive Google Map Ready</h4>
        <p className="text-[14px] text-[#6E5D50] max-w-md mt-2">
          Google Maps Platform API key is not present in this environment. You can still open any
          boutique location directly in Google Maps below.
        </p>
        <a
          href={selectedStore.mapQuery}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 bg-[#D4AF37] text-[#3B3028] font-semibold text-[13.5px] px-5 py-2.5 hover:bg-[#C19B26] transition-colors"
        >
          <span>Open {selectedStore.city} Showroom in Google Maps</span>
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    );
  }

  return (
    <div className={`${heightClass} w-full border border-[#3B3028]/15 overflow-hidden bg-[#F8F4EC]`}>
      <APIProvider apiKey={apiKey} libraries={['marker']} language="en" region="IN">
        <GoogleMap
          mapId="DEMO_MAP_ID"
          defaultCenter={selectedStore.coordinates}
          defaultZoom={stores.length > 1 ? 5 : 14}
          gestureHandling="greedy"
          internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
          style={{ width: '100%', height: '100%' }}
        >
          <MapViewportSync
            center={selectedStore.coordinates}
            zoom={stores.length === 1 ? 14 : 12}
          />
          {stores.map((store) => (
            <StoreMarker
              key={store.id}
              store={store}
              isSelected={store.id === selectedStore.id}
              onSelect={onSelectStore}
            />
          ))}
        </GoogleMap>
      </APIProvider>
    </div>
  );
}

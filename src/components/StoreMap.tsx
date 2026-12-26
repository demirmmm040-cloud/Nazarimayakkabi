import {useCallback, useEffect, useState} from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin} from 'lucide-react';
import {STORE_CONFIG} from '../data/storeData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const STORE_COORDS = STORE_CONFIG.coordinates;
const COORDS_QUERY = `${STORE_COORDS.lat},${STORE_COORDS.lng}`;

function EmbedFallback() {
  if (MAPS_API_KEY) {
    const params = new URLSearchParams({
      key: MAPS_API_KEY,
      q: COORDS_QUERY,
      language: 'tr',
      region: 'TR',
      zoom: '18',
      solution_id: ATTRIBUTION_ID,
    });
    return (
      <div className="relative h-full w-full bg-[#EEEEEE]">
        <iframe
          title="NAZARIM AYAKKABI Gaziantep Mağaza Konumu"
          src={`https://www.google.com/maps/embed/v1/place?${params.toString()}`}
          className="h-full w-full border-0"
          style={{border: 0, minHeight: 200}}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#F8F7F4] p-8 text-center">
      <MapPin className="mb-3 h-7 w-7 text-[#C8A97E]" />
      <p className="font-display text-lg font-semibold text-[#171717]">
        {STORE_CONFIG.brandName}
      </p>
      <p className="mt-1 max-w-sm text-sm text-[#171717]/75">
        {STORE_CONFIG.address.full}
      </p>
      <a
        href={STORE_CONFIG.socialLinks.googleMaps}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#171717]/85"
      >
        Google Haritalar&apos;da Aç
        <ExternalLink className="h-4 w-4" />
      </a>
    </div>
  );
}

function InteractiveStoreMap() {
  const apiStatus = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [useEmbedFallback, setUseEmbedFallback] = useState(false);

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      setUseEmbedFallback(true);
    }
  }, [apiStatus]);

  const handleCloseInfo = useCallback(() => {
    setInfoOpen(false);
  }, []);

  if (useEmbedFallback) {
    return <EmbedFallback />;
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={STORE_COORDS}
      defaultZoom={18}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={false}
      fullscreenControl={true}
      internalUsageAttributionIds={[ATTRIBUTION_ID]}
      style={{width: '100%', height: '100%'}}
    >
      <AdvancedMarker
        ref={markerRef}
        position={STORE_COORDS}
        title={STORE_CONFIG.brandName}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#171717" borderColor="#C8A97E" glyphColor="#C8A97E" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onClose={handleCloseInfo}>
          <div className="max-w-[240px] p-1 text-[#171717]">
            <p className="font-display text-sm font-bold text-[#171717]">
              {STORE_CONFIG.brandName}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#171717]/75">
              {STORE_CONFIG.address.full}
            </p>
            <div className="mt-2.5 flex items-center gap-3">
              <a
                href={STORE_CONFIG.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] underline decoration-[#C8A97E] underline-offset-2"
              >
                Yol Tarifi Al
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={STORE_CONFIG.socialLinks.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#171717]/70 underline underline-offset-2 hover:text-[#171717]"
              >
                Haritada Aç
              </a>
            </div>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function StoreMap() {
  if (!MAPS_API_KEY) {
    return (
      <div className="h-[440px] w-full overflow-hidden border border-[#171717]/15 bg-[#FFFFFF] sm:h-[520px]">
        <EmbedFallback />
      </div>
    );
  }

  return (
    <div className="h-[440px] w-full overflow-hidden border border-[#171717]/15 bg-[#FFFFFF] sm:h-[520px]">
      <APIProvider apiKey={MAPS_API_KEY} language="tr" region="TR">
        <InteractiveStoreMap />
      </APIProvider>
    </div>
  );
}

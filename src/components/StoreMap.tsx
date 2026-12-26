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
import {BUSINESS_LOCATION} from '../data/storeData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';

// Sabit işletme koordinatları — hiçbir isim araması veya Places API sorgusu yapılmaz.
const BUSINESS_COORDS = {
  lat: BUSINESS_LOCATION.BUSINESS_LATITUDE,
  lng: BUSINESS_LOCATION.BUSINESS_LONGITUDE,
};
const COORDS_QUERY = `${BUSINESS_COORDS.lat},${BUSINESS_COORDS.lng}`;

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
          title={`${BUSINESS_LOCATION.BUSINESS_NAME} Konumu`}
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
        {BUSINESS_LOCATION.BUSINESS_NAME}
      </p>
      <a
        href={BUSINESS_LOCATION.BUSINESS_MAP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex items-center gap-2 bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#171717]/85"
      >
        Yol Tarifi Al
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
      defaultCenter={BUSINESS_COORDS}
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
        position={BUSINESS_COORDS}
        title={BUSINESS_LOCATION.BUSINESS_NAME}
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#171717"
          borderColor="#C8A97E"
          glyphColor="#C8A97E"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onClose={handleCloseInfo}>
          <div className="max-w-[220px] p-1 text-[#171717]">
            <p className="font-display text-sm font-bold text-[#171717]">
              {BUSINESS_LOCATION.BUSINESS_NAME}
            </p>
            <div className="mt-2">
              <a
                href={BUSINESS_LOCATION.BUSINESS_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#171717] underline decoration-[#C8A97E] underline-offset-2"
              >
                Yol Tarifi Al
                <ExternalLink className="h-3 w-3" />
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
      <div className="h-[400px] w-full overflow-hidden border border-[#171717]/15 bg-[#FFFFFF] sm:h-[460px] lg:h-[520px]">
        <EmbedFallback />
      </div>
    );
  }

  return (
    <div className="h-[400px] w-full overflow-hidden border border-[#171717]/15 bg-[#FFFFFF] sm:h-[460px] lg:h-[520px]">
      <APIProvider apiKey={MAPS_API_KEY} language="tr" region="TR">
        <InteractiveStoreMap />
      </APIProvider>
    </div>
  );
}

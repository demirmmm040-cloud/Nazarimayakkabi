import {useCallback, useEffect, useRef, useState} from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {ExternalLink, MapPin} from 'lucide-react';
import {STORE_CONFIG} from '../data/storeData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';
const PRIMARY_QUERY = `${STORE_CONFIG.brandName}, ${STORE_CONFIG.mapsQuery}`;
const FALLBACK_QUERY = STORE_CONFIG.mapsQuery;

interface ResolvedPlace {
  position: {lat: number; lng: number};
  title: string;
  address: string;
  mapsUri: string;
}

function EmbedFallback({message}: {message?: string}) {
  if (MAPS_API_KEY) {
    const params = new URLSearchParams({
      key: MAPS_API_KEY,
      q: FALLBACK_QUERY,
      language: 'tr',
      region: 'TR',
      zoom: '17',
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
        {message || STORE_CONFIG.address.full}
      </p>
      <a
        href={STORE_CONFIG.directionsUrl}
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
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedPlace | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [useEmbedFallback, setUseEmbedFallback] = useState(false);

  const lastFetchedKeyRef = useRef<string | null>(null);
  const inFlightRef = useRef<{key: string; promise: Promise<void>} | null>(null);

  const runSearch = useCallback(async () => {
    if (!placesLib) return;

    const requestKey = `${PRIMARY_QUERY}|${FALLBACK_QUERY}`;
    if (lastFetchedKeyRef.current === requestKey) return;
    if (inFlightRef.current?.key === requestKey) return;

    const task = (async () => {
      try {
        const searchWith = async (textQuery: string): Promise<ResolvedPlace | null> => {
          const response = await placesLib.Place.searchByText({
            textQuery,
            fields: ['id', 'displayName', 'formattedAddress', 'location', 'googleMapsURI'],
            maxResultCount: 1,
            language: 'tr',
            region: 'TR',
          });
          const place = response.places?.[0];
          if (!place?.location) return null;
          return {
            position: {
              lat: place.location.lat(),
              lng: place.location.lng(),
            },
            title: STORE_CONFIG.brandName,
            address: place.formattedAddress || STORE_CONFIG.address.full,
            mapsUri: place.googleMapsURI || STORE_CONFIG.directionsUrl,
          };
        };

        const found =
          (await searchWith(PRIMARY_QUERY)) || (await searchWith(FALLBACK_QUERY));

        lastFetchedKeyRef.current = requestKey;

        if (found) {
          setResolvedPlace(found);
        } else {
          setUseEmbedFallback(true);
        }
      } catch (err) {
        lastFetchedKeyRef.current = requestKey;
        console.error('Unable to resolve store location via Places API:', err);
        setUseEmbedFallback(true);
      } finally {
        setIsLoading(false);
        inFlightRef.current = null;
      }
    })();

    inFlightRef.current = {key: requestKey, promise: task};
    await task;
  }, [placesLib]);

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      setIsLoading(false);
      setUseEmbedFallback(true);
      return;
    }
    if (placesLib) {
      void runSearch();
    }
  }, [apiStatus, placesLib, runSearch]);

  const handleCloseInfo = useCallback(() => {
    setInfoOpen(false);
  }, []);

  if (useEmbedFallback) {
    return <EmbedFallback />;
  }

  if (isLoading || !resolvedPlace) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#F8F7F4] p-6 text-center">
        <div
          aria-hidden="true"
          className="mb-3 h-7 w-7 animate-spin rounded-full border-2 border-[#C8A97E] border-t-transparent"
        />
        <p className="text-sm text-[#171717]/70">Harita yükleniyor...</p>
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={resolvedPlace.position}
      defaultZoom={17}
      gestureHandling="cooperative"
      mapTypeControl={false}
      streetViewControl={false}
      fullscreenControl={true}
      internalUsageAttributionIds={[ATTRIBUTION_ID]}
      style={{width: '100%', height: '100%'}}
    >
      <AdvancedMarker
        ref={markerRef}
        position={resolvedPlace.position}
        title={resolvedPlace.title}
        onClick={() => setInfoOpen(true)}
      >
        <Pin background="#171717" borderColor="#C8A97E" glyphColor="#C8A97E" />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onClose={handleCloseInfo}>
          <div className="max-w-[230px] p-1 text-[#171717]">
            <p className="font-display text-sm font-semibold text-[#171717]">
              {resolvedPlace.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#171717]/75">
              {resolvedPlace.address}
            </p>
            <a
              href={resolvedPlace.mapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#171717] underline decoration-[#C8A97E] underline-offset-2"
            >
              Yol Tarifi Al
              <ExternalLink className="h-3 w-3" />
            </a>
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
      <APIProvider
        apiKey={MAPS_API_KEY}
        language="tr"
        region="TR"
      >
        <InteractiveStoreMap />
      </APIProvider>
    </div>
  );
}

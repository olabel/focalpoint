/// <reference types="google.maps" />
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  Compass,
  Loader2,
  MapPin,
  Phone,
} from 'lucide-react';
import { COMPANY_META, OfficeLocationSpec } from '../data/siteData';

interface ResolvedOfficePlace {
  spec: OfficeLocationSpec;
  position: google.maps.LatLngLiteral;
  formattedAddress: string;
  displayName: string;
  attributions: string[];
}

function toInternationalTel(localPhone: string): string {
  const digits = localPhone.replace(/\D+/g, '');
  if (digits.startsWith('0') && digits.length >= 10) {
    return `+234${digits.slice(1)}`;
  }
  return `+${digits}`;
}

function OfficeMapViewportController({
  selectedOffice,
  viewMode,
  resolvedOffices,
}: {
  selectedOffice: ResolvedOfficePlace | null;
  viewMode: 'focus' | 'national';
  resolvedOffices: Record<string, ResolvedOfficePlace>;
}) {
  const map = useMap();
  const coreLib = useMapsLibrary('core');

  useEffect(() => {
    if (!map) return;

    if (viewMode === 'national' && coreLib) {
      const entries = Object.values(resolvedOffices);
      if (entries.length > 1) {
        const bounds = new coreLib.LatLngBounds();
        entries.forEach((entry) => bounds.extend(entry.position));
        map.fitBounds(bounds, 56);
        return;
      }
    }

    if (selectedOffice) {
      map.panTo(selectedOffice.position);
      map.setZoom(selectedOffice.spec.zoom);
    }
  }, [map, coreLib, selectedOffice, viewMode, resolvedOffices]);

  return null;
}

const HAS_MAPS_API_KEY = Boolean((import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '').trim());

export function OfficeLocationMap({ isDark }: { isDark: boolean }) {
  const apiStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');

  const [resolvedOffices, setResolvedOffices] = useState<Record<string, ResolvedOfficePlace>>({});
  const [selectedId, setSelectedId] = useState<string>(COMPANY_META.offices[0].id);
  const [viewMode, setViewMode] = useState<'focus' | 'national'>('focus');
  const [infoOpenId, setInfoOpenId] = useState<string | null>(COMPANY_META.offices[0].id);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [isResolving, setIsResolving] = useState<boolean>(false);
  const [initTimedOut, setInitTimedOut] = useState<boolean>(false);

  const markerRefs = useRef<Record<string, google.maps.marker.AdvancedMarkerElement | null>>({});
  const hasFetchedRef = useRef<boolean>(false);

  const setMarkerRef = useCallback(
    (id: string) => (el: google.maps.marker.AdvancedMarkerElement | null) => {
      markerRefs.current[id] = el;
    },
    []
  );

  useEffect(() => {
    if (!HAS_MAPS_API_KEY) return;
    const timer = window.setTimeout(() => {
      if (!hasFetchedRef.current) {
        setInitTimedOut(true);
      }
    }, 6500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!HAS_MAPS_API_KEY || !placesLib || hasFetchedRef.current) return;
    hasFetchedRef.current = true;

    let cancelled = false;
    setIsResolving(true);
    setLookupError(null);

    const resolveAll = async () => {
      const resolved: Record<string, ResolvedOfficePlace> = {};

      for (const office of COMPANY_META.offices) {
        try {
          const { places } = await placesLib.Place.searchByText({
            textQuery: office.searchQuery,
            fields: ['id', 'displayName', 'formattedAddress', 'location'],
            maxResultCount: 1,
            region: 'ng',
            language: 'en',
          });

          const match = places?.[0];
          if (match?.location) {
            const loc = match.location;
            const lat = typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat);
            const lng = typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng);
            const attrTexts = Array.isArray(match.attributions)
              ? match.attributions
                  .map((a: { provider?: string | null }) => a.provider || '')
                  .filter(Boolean)
              : [];

            resolved[office.id] = {
              spec: office,
              position: { lat, lng },
              formattedAddress: match.formattedAddress || office.address,
              displayName: match.displayName || office.city,
              attributions: attrTexts,
            };
          }
        } catch (err: unknown) {
          const msg = err instanceof Error ? err.message : String(err);
          if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('OVER_QUERY_LIMIT')) {
            window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
          }
          if (!cancelled) {
            setLookupError(
              'Unable to resolve office coordinates from Google Maps right now. Use direct map links below.'
            );
          }
          break;
        }
      }

      if (!cancelled) {
        setResolvedOffices(resolved);
        setIsResolving(false);
      }
    };

    void resolveAll();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  const handleSelectHub = (id: string) => {
    setSelectedId(id);
    setViewMode('focus');
    setInfoOpenId(id);
  };

  const handleNationalView = () => {
    setViewMode('national');
    setInfoOpenId(null);
  };

  const resolvedList = COMPANY_META.offices
    .map((office) => resolvedOffices[office.id])
    .filter((item): item is ResolvedOfficePlace => Boolean(item));

  const primaryPlace = resolvedOffices[COMPANY_META.offices[0].id] || resolvedList[0] || null;
  const activeOffice = resolvedOffices[selectedId] || primaryPlace;
  const activeSpec =
    COMPANY_META.offices.find((o) => o.id === selectedId) || COMPANY_META.offices[0];
  const infoWindowTarget = infoOpenId ? resolvedOffices[infoOpenId] : null;
  const activeMarkerEl = infoOpenId ? markerRefs.current[infoOpenId] : null;

  const hasApiError =
    !HAS_MAPS_API_KEY ||
    initTimedOut ||
    apiStatus === APILoadingStatus.AUTH_FAILURE ||
    apiStatus === APILoadingStatus.FAILED;

  const allAttributions = Array.from(
    new Set(resolvedList.flatMap((r) => r.attributions))
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050810] items-stretch">
      {/* Left Rail: Interactive Office & Regional Reach Selector */}
      <div className="lg:col-span-5 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800">
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {COMPANY_META.offices.map((office, idx) => {
            const isSelected = selectedId === office.id && viewMode === 'focus';
            const resolved = resolvedOffices[office.id];

            return (
              <button
                key={office.id}
                type="button"
                onClick={() => handleSelectHub(office.id)}
                className={`w-full text-left p-5 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#14367D]/[0.05] dark:bg-[#3B8FD6]/[0.1]'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-900/40'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                      <span className="font-mono-tabular">0{idx + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{office.region}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-slate-950 dark:text-slate-50">
                      {office.city}
                    </h3>
                  </div>
                  <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-slate-400 shrink-0">
                    {office.badge}
                  </span>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {resolved?.formattedAddress || office.address}
                </p>
                <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {office.corridorScope}
                </p>
              </button>
            );
          })}
        </div>

        {/* Direct Headquarters Contact & National Reach Toggle */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-[#F6F8FA] dark:bg-[#080D18] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
            <Phone className="w-3.5 h-3.5 text-[#14367D] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-x-2 font-mono-tabular">
              {COMPANY_META.phones.map((phone, idx) => (
                <span key={phone} className="inline-flex items-center gap-2">
                  <a
                    href={`tel:${toInternationalTel(phone)}`}
                    className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    {phone}
                  </a>
                  {idx < COMPANY_META.phones.length - 1 && (
                    <span aria-hidden="true" className="text-slate-400">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={handleNationalView}
            disabled={resolvedList.length < 2}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 disabled:opacity-50 cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>View Full Regional Network</span>
          </button>
        </div>
      </div>

      {/* Right Rail: Interactive Google Map Container */}
      <div className="lg:col-span-7 flex flex-col">
        <div className="relative h-[440px] lg:h-[520px] w-full overflow-hidden bg-slate-100 dark:bg-[#0D1424]">
          {hasApiError ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
              <Building2 className="w-8 h-8 text-[#14367D] dark:text-[#60A5FA]" aria-hidden="true" />
              <div className="space-y-2 max-w-md">
                <p className="font-mono-tabular text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                  {activeSpec.region} · {activeSpec.badge}
                </p>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-slate-50">
                  {activeSpec.city}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeSpec.address}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {activeSpec.corridorScope}
                </p>
              </div>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeSpec.searchQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-xs font-semibold hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors"
              >
                <span>Open Hub in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          ) : !primaryPlace ? (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-3">
              {lookupError ? (
                <>
                  <AlertTriangle className="w-7 h-7 text-amber-500" />
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md">
                    {lookupError}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Headquarters: {COMPANY_META.headquarters}
                  </p>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeSpec.searchQuery)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14367D] dark:text-[#60A5FA] underline underline-offset-4"
                  >
                    <span>Open {activeSpec.city} in Google Maps</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </>
              ) : (
                <>
                  <Loader2 className="w-6 h-6 animate-spin text-[#14367D] dark:text-[#60A5FA]" />
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {isResolving
                      ? 'Locating Focal Point Ikeja HQ and regional hubs...'
                      : 'Loading interactive office & regional network map...'}
                  </p>
                </>
              )}
            </div>
          ) : (
            <GoogleMap
              defaultCenter={primaryPlace.position}
              defaultZoom={primaryPlace.spec.zoom}
              mapId="DEMO_MAP_ID"
              colorScheme={isDark ? 'DARK' : 'LIGHT'}
              gestureHandling="cooperative"
              mapTypeControl={false}
              streetViewControl={false}
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              style={{ width: '100%', height: '100%' }}
            >
              <OfficeMapViewportController
                selectedOffice={activeOffice}
                viewMode={viewMode}
                resolvedOffices={resolvedOffices}
              />

              {resolvedList.map((item) => {
                const isHq = item.spec.id === 'ikeja-hq';
                const isActive = item.spec.id === selectedId;
                return (
                  <AdvancedMarker
                    key={item.spec.id}
                    ref={setMarkerRef(item.spec.id)}
                    position={item.position}
                    title={`${item.spec.city} — ${item.spec.region}`}
                    onClick={() => handleSelectHub(item.spec.id)}
                  >
                    <Pin
                      background={isHq ? '#14367D' : isActive ? '#2D82C9' : '#0F172A'}
                      borderColor={isHq ? '#60A5FA' : '#94A3B8'}
                      glyphColor="#FFFFFF"
                      scale={isHq || isActive ? 1.2 : 1.0}
                    />
                  </AdvancedMarker>
                );
              })}

              {infoWindowTarget && activeMarkerEl && (
                <InfoWindow
                  anchor={activeMarkerEl}
                  maxWidth={280}
                  onCloseClick={() => setInfoOpenId(null)}
                >
                  <div className="p-1 text-slate-900 space-y-1.5">
                    <div className="text-[11px] font-semibold text-[#14367D]">
                      {infoWindowTarget.spec.region}
                    </div>
                    <div className="text-sm font-bold text-slate-900">
                      {infoWindowTarget.spec.city}
                    </div>
                    <p className="text-xs text-slate-600 leading-snug">
                      {infoWindowTarget.formattedAddress}
                    </p>
                    <p className="text-[11px] text-slate-500 pt-1 border-t border-slate-200">
                      {infoWindowTarget.spec.focusDisciplines}
                    </p>
                  </div>
                </InfoWindow>
              )}
            </GoogleMap>
          )}

          {/* Map Overlay Control Strip */}
          {primaryPlace && (
            <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleSelectHub('ikeja-hq')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold shadow-sm border transition-colors cursor-pointer ${
                  viewMode === 'focus' && selectedId === 'ikeja-hq'
                    ? 'bg-[#14367D] text-white border-[#14367D]'
                    : 'bg-white/95 dark:bg-[#0D1424]/95 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:bg-white'
                }`}
              >
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ikeja HQ</span>
              </button>
              <button
                type="button"
                onClick={handleNationalView}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-semibold shadow-sm border transition-colors cursor-pointer ${
                  viewMode === 'national'
                    ? 'bg-[#14367D] text-white border-[#14367D]'
                    : 'bg-white/95 dark:bg-[#0D1424]/95 text-slate-800 dark:text-slate-100 border-slate-200 dark:border-slate-700 hover:bg-white'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>All 4 Regional Hubs</span>
              </button>
            </div>
          )}
        </div>

        {/* Places API attribution notice if returned */}
        {allAttributions.length > 0 && (
          <p className="px-4 py-2 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
            Map data &amp; place verification: {allAttributions.join(', ')}
          </p>
        )}
      </div>
    </div>
  );
}

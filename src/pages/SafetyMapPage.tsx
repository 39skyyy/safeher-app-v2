import { useEffect, useState } from 'react';
import {
  DEFAULT_NAV_DESTINATION,
  DEFAULT_NAV_ORIGIN,
  SAFEHER_MY_MAPS_EMBED_URL,
  buildGoogleMapsDirectionsUrl,
  buildGoogleMapsEmbedUrl,
} from '../data/safeherData';
import type { PageId } from '../types';

type LayerId = 'lighting' | 'loitering' | 'equipment' | 'blindspot';
type RouteId = 'recommended' | 'shortcut';

interface SafetyMapPageProps {
  initialQuery?: string;
  onNavigate: (page: PageId) => void;
  onRequestGeolocation: (onSuccess: (lat: number, lng: number) => void, onStatus?: (text: string) => void) => void;
}

const LAYERS: { id: LayerId; label: string; icon: string; statusText: string }[] = [
  {
    id: 'lighting',
    label: '照明不足',
    icon: 'lightbulb',
    statusText: '圖層標示：照明不足路段',
  },
  {
    id: 'loitering',
    label: '可疑逗留',
    icon: 'visibility',
    statusText: '圖層標示：可疑逗留通報點',
  },
  {
    id: 'equipment',
    label: '設備異常',
    icon: 'videocam',
    statusText: '圖層標示：監視器或設備異常點',
  },
  {
    id: 'blindspot',
    label: '環境死角',
    icon: 'warning',
    statusText: '圖層標示：視線與環境死角區域',
  },
];

export function SafetyMapPage({
  initialQuery = '',
  onNavigate,
}: SafetyMapPageProps) {
  const [searchInput, setSearchInput] = useState(initialQuery);
  const [activeSearchQuery, setActiveSearchQuery] = useState<string | null>(
    initialQuery.trim() || null,
  );
  const [activeLayer, setActiveLayer] = useState<LayerId | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<RouteId>('recommended');
  const [statusNote, setStatusNote] = useState<string>(
    initialQuery.trim()
      ? `目的地：${initialQuery.trim()}`
      : '可直接拖曳或縮放查看 SafeHer 標記',
  );
  const [showLayerTip, setShowLayerTip] = useState(false);

  useEffect(() => {
    const trimmed = initialQuery.trim();
    if (trimmed) {
      setSearchInput(trimmed);
      setActiveSearchQuery(trimmed);
      setStatusNote(`目的地：${trimmed}`);
    } else {
      setSearchInput('');
      setActiveSearchQuery(null);
      setStatusNote('可直接拖曳或縮放查看 SafeHer 標記');
    }
  }, [initialQuery]);

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    if (!value.trim()) {
      setActiveSearchQuery(null);
      setStatusNote('可直接拖曳或縮放查看 SafeHer 標記');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (!trimmed) {
      setActiveSearchQuery(null);
      setStatusNote('可直接拖曳或縮放查看 SafeHer 標記');
      return;
    }
    setActiveSearchQuery(trimmed);
    setStatusNote(`目的地：${trimmed}`);
  };

  const handleBack = () => {
    setSearchInput('');
    setActiveSearchQuery(null);
    setStatusNote('可直接拖曳或縮放查看 SafeHer 標記');
    onNavigate('home');
  };

  const handleLayerSelect = (layer: (typeof LAYERS)[number]) => {
    if (activeLayer === layer.id) {
      setActiveLayer(null);
      setStatusNote(
        activeSearchQuery
          ? `目的地：${activeSearchQuery}`
          : '可直接拖曳或縮放查看 SafeHer 標記',
      );
      return;
    }
    setActiveLayer(layer.id);
    setStatusNote(layer.statusText);
  };

  const destination = activeSearchQuery || searchInput.trim() || DEFAULT_NAV_DESTINATION;
  const origin = DEFAULT_NAV_ORIGIN;
  const routeWaypointHint =
    selectedRoute === 'recommended' ? destination : `${destination} 49巷`;
  const directionsUrl = buildGoogleMapsDirectionsUrl(origin, routeWaypointHint);
  const mapEmbedSrc = activeSearchQuery
    ? buildGoogleMapsEmbedUrl(activeSearchQuery, 15)
    : SAFEHER_MY_MAPS_EMBED_URL;

  return (
    <>
      <header className="px-page-margin pt-gutter-lg pb-gutter-sm flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <button
              type="button"
              onClick={handleBack}
              aria-label="返回首頁"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-bright text-on-surface border border-outline-variant/50 shadow-sm transition duration-120 ease-out hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <h1 className="font-headline text-headline-md text-on-surface">安全地圖</h1>
          </div>

          <button
            type="button"
            onClick={() => setShowLayerTip((prev) => !prev)}
            aria-label="圖層設定"
            aria-pressed={showLayerTip}
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-bright text-on-surface border border-outline-variant/50 shadow-sm transition duration-120 ease-out hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              tune
            </span>
          </button>
        </div>

        <form
          role="search"
          onSubmit={handleSearchSubmit}
          className="w-full flex items-center gap-gutter-sm rounded-full bg-surface-bright border border-outline-variant/60 px-gutter-lg py-gutter-sm shadow-sm focus-within:ring-2 focus-within:ring-primary"
        >
          <button
            type="submit"
            aria-label="搜尋路線目的地"
            className="inline-flex items-center justify-center text-primary shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              search
            </span>
          </button>
          <input
            type="search"
            value={searchInput}
            onChange={(e) => handleSearchChange(e.target.value)}
            aria-label="搜尋目的地或安全據點"
            placeholder="輸入目的地或安全據點"
            className="w-full border-0 bg-transparent p-0 font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-0"
          />
        </form>

        <div
          className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar"
          role="group"
          aria-label="地圖圖層篩選"
        >
          {LAYERS.map((layer) => {
            const active = activeLayer === layer.id;
            return (
              <button
                key={layer.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleLayerSelect(layer)}
                className={`shrink-0 inline-flex items-center gap-gutter-xs rounded-full px-gutter-md py-gutter-xs font-label text-label-sm transition duration-120 ease-out active:scale-95 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-secondary text-on-secondary shadow-sm'
                    : 'bg-surface-bright border border-outline-variant/60 text-on-surface-variant hover:bg-lavender-soft hover:text-secondary'
                }`}
              >
                <span
                  className={`material-symbols-outlined text-label-lg ${
                    active ? 'text-on-secondary material-fill' : 'text-secondary'
                  }`}
                  aria-hidden="true"
                >
                  {layer.icon}
                </span>
                <span>{layer.label}</span>
              </button>
            );
          })}
        </div>

        {showLayerTip && (
          <div className="rounded-lg bg-mint-soft border border-outline-variant/40 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-on-primary-container">
              可直接使用地圖雙指或滾輪拖曳縮放查看標記
            </span>
          </div>
        )}
      </header>

      <main className="flex-1 px-page-margin pb-gutter-md flex flex-col gap-gutter-lg">
        {/* Real Google My Maps Embedded View */}
        <section aria-label="詳細安全地圖">
          <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-sm shadow-sm flex flex-col gap-gutter-sm">
            <div className="relative w-full h-72 rounded-lg overflow-hidden border border-outline-variant/40 bg-surface-container-low">
              <iframe
                key={mapEmbedSrc}
                title={
                  activeSearchQuery
                    ? `SafeHer 搜尋結果：${activeSearchQuery}`
                    : 'SafeHer 安全地圖 Google 我的地圖'
                }
                src={mapEmbedSrc}
                width="100%"
                height="100%"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>

            <div className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
              <span className="font-label text-label-sm text-on-surface-variant truncate">
                {statusNote}
              </span>
            </div>
          </article>
        </section>

        {/* Route Comparison Section */}
        <section aria-label="多條路線比較" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">路線安全比較</h2>
            <span className="font-label text-label-sm text-on-surface-variant">共 2 條步行路線</span>
          </div>

          <button
            type="button"
            onClick={() => setSelectedRoute('recommended')}
            aria-pressed={selectedRoute === 'recommended'}
            className={`w-full text-left rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition duration-120 ease-out active:scale-95 cursor-pointer ${
              selectedRoute === 'recommended'
                ? 'bg-primary-container border-2 border-primary'
                : 'bg-surface-bright border border-outline-variant/50 hover:bg-mint-soft'
            }`}
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-primary text-on-primary whitespace-nowrap shrink-0">
                  安心推薦
                </span>
                <h3
                  className={`font-title text-title-md truncate ${
                    selectedRoute === 'recommended' ? 'text-on-primary-container' : 'text-on-surface'
                  }`}
                >
                  大安路安心路線
                </h3>
              </div>
              <span
                className={`font-mono text-mono-sm tabular-nums whitespace-nowrap shrink-0 ${
                  selectedRoute === 'recommended' ? 'text-on-primary-container' : 'text-on-surface-variant'
                }`}
              >
                12 分鐘 · 850m
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              沿途照明覆蓋 96%，經過 6 支監視器與 2 處 24H 便利商店庇護點。
            </p>
          </button>

          <button
            type="button"
            onClick={() => setSelectedRoute('shortcut')}
            aria-pressed={selectedRoute === 'shortcut'}
            className={`w-full text-left rounded-xl p-gutter-lg shadow-sm flex flex-col gap-gutter-sm transition duration-120 ease-out active:scale-95 cursor-pointer ${
              selectedRoute === 'shortcut'
                ? 'bg-primary-container border-2 border-primary'
                : 'bg-surface-bright border border-outline-variant/50 hover:bg-mint-soft'
            }`}
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-blush-soft text-error whitespace-nowrap shrink-0">
                  1 處提醒
                </span>
                <h3
                  className={`font-title text-title-md truncate ${
                    selectedRoute === 'shortcut' ? 'text-on-primary-container' : 'text-on-surface'
                  }`}
                >
                  49 巷捷徑路線
                </h3>
              </div>
              <span
                className={`font-mono text-mono-sm tabular-nums whitespace-nowrap shrink-0 ${
                  selectedRoute === 'shortcut' ? 'text-on-primary-container' : 'text-on-surface-variant'
                }`}
              >
                9 分鐘 · 680m
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              距離較短，但行經 49 巷口（2小時前有夥伴回報路燈閃爍）。
            </p>
          </button>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md shadow-md transition duration-120 ease-out hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              navigation
            </span>
            <span className="font-label text-label-lg">
              {selectedRoute === 'recommended' ? '開始安心路線導航' : '開始捷徑路線導航'}
            </span>
          </a>
        </section>
      </main>
    </>
  );
}

import { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import {
  DESIGN_IMAGES,
  SAFEHER_MY_MAPS_EMBED_URL,
  buildGoogleMapsEmbedUrl,
} from '../data/safeherData';
import type { PageId, SafeHerStats } from '../types';

interface HomePageProps {
  stats: SafeHerStats;
  onNavigate: (page: PageId, mapQuery?: string) => void;
  onOpenNotifications: () => void;
  onRequestGeolocation: (onSuccess: (lat: number, lng: number) => void, onStatus?: (text: string) => void) => void;
}

export function HomePage({
  stats,
  onNavigate,
  onOpenNotifications,
}: HomePageProps) {
  const [searchInput, setSearchInput] = useState('');
  const [activeSearchQuery, setActiveSearchQuery] = useState<string | null>(null);
  const [badgeText, setBadgeText] = useState('台北市');

  const handleSearchChange = (value: string) => {
    setSearchInput(value);
    if (!value.trim()) {
      setActiveSearchQuery(null);
      setBadgeText('台北市');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchInput.trim();
    if (!trimmed) {
      setActiveSearchQuery(null);
      setBadgeText('台北市');
      return;
    }
    setActiveSearchQuery(trimmed);
    setBadgeText('已指定地點');
  };

  const mapEmbedSrc = activeSearchQuery
    ? buildGoogleMapsEmbedUrl(activeSearchQuery, 15)
    : SAFEHER_MY_MAPS_EMBED_URL;

  return (
    <>
      <header className="px-page-margin pt-gutter-lg pb-gutter-sm flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-10 h-10 rounded-full bg-secondary-container text-secondary flex items-center justify-center shadow-sm shrink-0">
            <span className="material-symbols-outlined text-headline-md material-fill" aria-hidden="true">
              shield_person
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-md text-on-surface leading-tight">SafeHer</span>
            <span className="font-label text-label-sm text-primary">安心同行</span>
          </div>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="開啟通知（2則未讀）"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-bright text-on-surface border border-outline-variant/50 shadow-sm transition duration-120 ease-out hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              notifications
            </span>
          </button>
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-gutter-xs rounded-full bg-error text-on-error tabular-nums shadow-sm pointer-events-none"
          >
            <span className="font-label text-label-sm">2</span>
          </span>
        </div>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-xl">
        {/* Editorial Pastel Hero Banner */}
        <section
          aria-label="安心同行理念"
          className="rounded-xl bg-surface-bright border border-outline-variant/40 overflow-hidden shadow-sm flex items-stretch"
        >
          <div className="flex-1 min-w-0 p-gutter-lg flex flex-col gap-gutter-sm justify-center">
            <span className="inline-flex self-start items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-mint-soft text-primary font-label text-label-sm">
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                wb_sunny
              </span>
              今日周邊照明良好
            </span>
            <h1 className="font-headline text-headline-lg-mobile text-on-surface text-balance">
              讓每一段路，都能安心前行。
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              探索環境，掌握資訊，讓安全成為日常。
            </p>
          </div>
          <div className="w-36 shrink-0 relative overflow-hidden bg-surface-container-low">
            <SafeImage
              src={DESIGN_IMAGES.heroWalkPastel}
              alt="女性在柔和粉彩城市步道安心前行的插畫"
              fallbackIcon="directions_walk"
              className="w-full h-full object-cover object-right"
            />
            <div className="absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-surface-bright to-transparent pointer-events-none" />
          </div>
        </section>

        {/* Destination Searchbar */}
        <section aria-label="搜尋目的地">
          <form
            role="search"
            onSubmit={handleSearchSubmit}
            className="w-full flex items-center gap-gutter-sm rounded-full bg-surface-bright border border-outline-variant/60 px-gutter-lg py-gutter-sm shadow-sm focus-within:ring-2 focus-within:ring-primary"
          >
            <button
              type="submit"
              aria-label="搜尋地點"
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
              aria-label="搜尋地點或目的地"
              placeholder="搜尋地點或目的地"
              className="w-full border-0 bg-transparent p-0 font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-0"
            />
          </form>
        </section>

        {/* Live Safety Map Preview Card (Real Google Maps iframe) */}
        <section aria-label="即時安全地圖預覽">
          <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-md shadow-sm flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <h2 className="font-title text-title-md text-on-surface whitespace-nowrap">
                  周邊安全動態
                </h2>
                <span
                  role="status"
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-primary-container text-on-primary-container whitespace-nowrap shrink-0"
                >
                  <span className="font-label text-label-sm">{badgeText}</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('safety-map', searchInput.trim() || undefined)}
                aria-label="前往安全地圖"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface-container-low border border-outline-variant/50 text-primary font-label text-label-sm transition duration-120 ease-out hover:bg-mint-soft active:scale-95 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>安全地圖</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </header>

            <div className="relative w-full h-56 rounded-lg overflow-hidden border border-outline-variant/40 bg-surface-container-low">
              <iframe
                key={mapEmbedSrc}
                title={
                  activeSearchQuery
                    ? `SafeHer 搜尋結果：${activeSearchQuery}`
                    : 'SafeHer 周邊安全動態 Google 我的地圖'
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
          </article>
        </section>

        {/* Quick Actions Row */}
        <section aria-label="核心功能入口" className="flex flex-col gap-gutter-sm">
          <div className="grid grid-cols-4 gap-gutter-sm items-stretch">
            <button
              type="button"
              onClick={() => onNavigate('safety-map')}
              className="h-full rounded-lg bg-surface-bright border border-outline-variant/40 px-gutter-xs py-gutter-md shadow-sm flex flex-col items-center justify-center gap-gutter-sm text-center transition duration-120 ease-out hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <span className="w-11 h-11 rounded-md bg-lavender-soft text-secondary inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md material-fill" aria-hidden="true">
                  location_on
                </span>
              </span>
              <span className="font-label text-label-sm text-on-surface whitespace-nowrap">
                安全地圖
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('anonymous-report')}
              className="h-full rounded-lg bg-surface-bright border border-outline-variant/40 px-gutter-xs py-gutter-md shadow-sm flex flex-col items-center justify-center gap-gutter-sm text-center transition duration-120 ease-out hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <span className="w-11 h-11 rounded-md bg-blush-soft text-error inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md material-fill" aria-hidden="true">
                  campaign
                </span>
              </span>
              <span className="font-label text-label-sm text-on-surface whitespace-nowrap">
                匿名回報
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('scenario-sim')}
              className="h-full rounded-lg bg-surface-bright border border-outline-variant/40 px-gutter-xs py-gutter-md shadow-sm flex flex-col items-center justify-center gap-gutter-sm text-center transition duration-120 ease-out hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <span className="w-11 h-11 rounded-md bg-mint-soft text-primary inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md material-fill" aria-hidden="true">
                  psychology_alt
                </span>
              </span>
              <span className="font-label text-label-sm text-on-surface whitespace-nowrap">
                情境模擬
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('safety-guide')}
              className="h-full rounded-lg bg-surface-bright border border-outline-variant/40 px-gutter-xs py-gutter-md shadow-sm flex flex-col items-center justify-center gap-gutter-sm text-center transition duration-120 ease-out hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
            >
              <span className="w-11 h-11 rounded-md bg-sunny-soft text-on-tertiary-container inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-headline-md material-fill" aria-hidden="true">
                  diversity_3
                </span>
              </span>
              <span className="font-label text-label-sm text-on-surface whitespace-nowrap">
                安全指南
              </span>
            </button>
          </div>
        </section>

        {/* Sunny "Pick up" Community Highlight */}
        <section aria-label="精選社群通知">
          <article className="w-full rounded-xl bg-sunny-soft border border-outline-variant/30 p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-inverse-surface text-inverse-on-surface">
                Pick up
              </span>
              <span className="font-mono text-mono-sm text-on-tertiary-container tabular-nums">
                15分鐘前
              </span>
            </header>
            <div>
              <h3 className="font-title text-title-md text-on-tertiary-container mb-gutter-xs">
                捷運忠孝復興站 2號出口照明修復完成
              </h3>
              <p className="font-body text-body-md text-on-tertiary-container text-pretty">
                已有 12 位夥伴確認該路段夜間能見度良好，可安心步行返家。
              </p>
            </div>
            <footer className="flex items-center justify-end">
              <button
                type="button"
                onClick={() => onNavigate('safety-map', '捷運忠孝復興站 2號出口')}
                className="inline-flex items-center gap-gutter-xs rounded-full bg-surface-bright text-on-surface px-gutter-lg py-gutter-sm shadow-sm transition duration-120 ease-out hover:opacity-90 active:scale-95 cursor-pointer"
              >
                <span className="font-label text-label-lg">查看安心路線</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </footer>
          </article>
        </section>

        {/* Safety Data Center Banner (synced with localStorage report count) */}
        <section aria-label="安全數據中心">
          <button
            type="button"
            onClick={() => onNavigate('data-center')}
            className="w-full text-left rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-lg shadow-sm flex items-center justify-between gap-gutter-md transition duration-120 ease-out hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <div className="flex items-center gap-gutter-md min-w-0">
              <span className="w-11 h-11 rounded-full bg-lavender-soft text-secondary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  bar_chart
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs min-w-0">
                <h3 className="font-title text-title-md text-on-surface">安全數據中心</h3>
                <p className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  本月 {stats.totalReports.toLocaleString()} 筆回報・查看熱點地圖與統計分析
                </p>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline shrink-0" aria-hidden="true">
              chevron_right
            </span>
          </button>
        </section>
      </main>
    </>
  );
}

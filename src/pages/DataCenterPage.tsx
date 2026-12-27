import { useState } from 'react';
import { SAFEHER_MY_MAPS_EMBED_URL } from '../data/safeherData';
import type { PageId, SafeHerStats } from '../types';

interface DataCenterPageProps {
  stats: SafeHerStats;
  onNavigate: (page: PageId) => void;
  onRequestGeolocation: (onSuccess: (lat: number, lng: number) => void, onStatus?: (text: string) => void) => void;
}

export function DataCenterPage({
  stats,
  onNavigate,
  onRequestGeolocation,
}: DataCenterPageProps) {
  const [regionLabel, setRegionLabel] = useState('台北市');

  const handleLocate = () => {
    onRequestGeolocation(
      (lat, lng) => {
        setRegionLabel(`即時定位 (${lat.toFixed(4)}, ${lng.toFixed(4)})`);
      },
      (msg) => {
        setRegionLabel(msg);
      },
    );
  };

  return (
    <>
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="返回首頁"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-bright text-on-surface border border-outline-variant/50 shadow-sm transition duration-120 ease-out hover:bg-mint-soft active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              arrow_back
            </span>
          </button>
          <h1 className="font-headline text-headline-md text-on-surface">安全數據中心</h1>
        </div>

        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container whitespace-nowrap shrink-0"
        >
          <span className="font-label text-label-sm">近 30 天</span>
        </span>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-lg">
        {/* Top Summary Metrics */}
        <section aria-label="數據總覽" className="grid grid-cols-2 gap-gutter-md items-stretch">
          <article className="h-full rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">社群有效回報</span>
            <span className="font-display text-display-lg-mobile text-primary tabular-nums">
              {stats.totalReports.toLocaleString()}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              {stats.userReportCount > 0
                ? `含您新增 ${stats.userReportCount} 筆`
                : '較上月 +14%'}
            </span>
          </article>

          <article className="h-full rounded-xl bg-sunny-soft border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-tertiary-container">已改善案件</span>
            <span className="font-display text-display-lg-mobile text-on-tertiary-container tabular-nums">
              {stats.improvedCases.toLocaleString()}
            </span>
            <span className="font-label text-label-sm text-on-tertiary-container">
              照明與設備修復
            </span>
          </article>
        </section>

        {/* Hotspot Map Summary */}
        <section aria-label="安全熱點分布">
          <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-md shadow-sm flex flex-col gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm px-gutter-xs">
              <div className="flex items-center gap-gutter-sm min-w-0">
                <h2 className="font-title text-title-md text-on-surface whitespace-nowrap">
                  區域熱點分布
                </h2>
                <span className="font-label text-label-sm text-on-surface-variant truncate">
                  {regionLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={handleLocate}
                aria-label="取得同意並進行即時定位"
                className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-mint-soft text-primary font-label text-label-sm hover:opacity-90 active:scale-95 transition duration-120 ease-out shrink-0 cursor-pointer"
              >
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  my_location
                </span>
                <span>即時定位</span>
              </button>
            </header>

            <div className="relative w-full h-56 rounded-lg overflow-hidden border border-outline-variant/40 bg-surface-container-low">
              <iframe
                title="SafeHer 安全數據中心 Google 我的地圖"
                src={SAFEHER_MY_MAPS_EMBED_URL}
                width="100%"
                height="100%"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>

            <button
              type="button"
              onClick={() => onNavigate('safety-map')}
              className="w-full rounded-lg bg-surface-container-low border border-outline-variant/40 px-gutter-md py-gutter-sm flex items-center justify-between gap-gutter-sm transition duration-120 ease-out hover:bg-mint-soft active:scale-95 cursor-pointer"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  map
                </span>
                <span className="font-label text-label-sm text-on-surface">
                  前往安全地圖查看即時熱點
                </span>
              </div>
              <span className="material-symbols-outlined text-title-md text-on-surface-variant" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </article>
        </section>

        {/* Problem Type Breakdown (Dynamically calculated from base + user localStorage reports) */}
        <section
          aria-label="問題類型統計"
          className="rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-on-surface">問題類型佔比</h2>
            <span className="font-label text-label-sm text-on-surface-variant">依回報次數排序</span>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {stats.breakdown.map((item) => (
              <div key={item.id} className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-body text-body-md text-on-surface">{item.label}</span>
                  <span className={`font-mono text-mono-sm ${item.textClass} tabular-nums`}>
                    {item.percentage}%
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className={`h-full rounded-full ${item.barClass} transition-all duration-300`}
                    style={{ width: `${Math.max(2, item.percentage)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Improvement Progress Tracker */}
        <section aria-label="改善進度追蹤" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">環境改善進度</h2>
            <span className="font-label text-label-sm text-primary">管理單位同步中</span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <article className="rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-md shadow-sm flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">忠孝復興站 2號出口</span>
                <span className="font-body text-body-md text-on-surface-variant">
                  已增設 3 盞 LED 感應路燈
                </span>
              </div>
              <span className="shrink-0 font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-mint-soft text-primary whitespace-nowrap">
                已完成
              </span>
            </article>

            <article className="rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-md shadow-sm flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">大安路一段 49 巷口</span>
                <span className="font-body text-body-md text-on-surface-variant">
                  已通報工務單位排程檢修
                </span>
              </div>
              <span className="shrink-0 font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-sunny-soft text-on-tertiary-container whitespace-nowrap">
                處理中
              </span>
            </article>
          </div>
        </section>
      </main>
    </>
  );
}

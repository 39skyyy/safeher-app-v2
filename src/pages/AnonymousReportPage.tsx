import { useEffect, useRef, useState } from 'react';
import {
  REPORT_CATEGORIES,
  SAFEHER_MY_MAPS_EMBED_URL,
  buildGoogleMapsEmbedUrl,
} from '../data/safeherData';
import type { AnonymousReport, PageId, ReportCategoryId, ReportTimeframe } from '../types';

interface AnonymousReportPageProps {
  onNavigate: (page: PageId) => void;
  onSubmitReport: (report: Omit<AnonymousReport, 'id' | 'createdAt'>) => void;
  onRequestGeolocation: (onSuccess: (lat: number, lng: number) => void, onStatus?: (text: string) => void) => void;
}

const TIMEFRAMES: ReportTimeframe[] = ['剛剛發生', '1小時內', '夜間常見狀況'];

export function AnonymousReportPage({
  onNavigate,
  onSubmitReport,
}: AnonymousReportPageProps) {
  const [locationInput, setLocationInput] = useState('');
  const [locationDisplay, setLocationDisplay] = useState('尚未指定地點');
  const [activeMapQuery, setActiveMapQuery] = useState<string | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [category, setCategory] = useState<ReportCategoryId>('lighting');
  const [timeframe, setTimeframe] = useState<ReportTimeframe>('剛剛發生');
  const [notes, setNotes] = useState('');
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const locationInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const locatedCoordRef = useRef<string | null>(null);

  useEffect(() => {
    const trimmed = locationInput.trim();
    if (trimmed && trimmed === locatedCoordRef.current) {
      return;
    }
    const timer = window.setTimeout(() => {
      if (!trimmed) {
        locatedCoordRef.current = null;
        setActiveMapQuery(null);
        setLocationDisplay((prev) =>
          prev === '無法取得定位，請手動輸入路段' ? prev : '尚未指定地點',
        );
        return;
      }
      locatedCoordRef.current = null;
      setActiveMapQuery(trimmed);
      setLocationDisplay(trimmed);
    }, 450);
    return () => window.clearTimeout(timer);
  }, [locationInput]);

  const handleLocationInput = (val: string) => {
    locatedCoordRef.current = null;
    setLocationInput(val);
    setLocationError(null);
    setSubmitted(false);
    if (!val.trim()) {
      setLocationDisplay('尚未指定地點');
      setActiveMapQuery(null);
    }
  };

  const handleLocationKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== 'Enter') return;
    e.preventDefault();
    const trimmed = locationInput.trim();
    locatedCoordRef.current = null;
    setLocationError(null);
    if (!trimmed) {
      setActiveMapQuery(null);
      setLocationDisplay('尚未指定地點');
      return;
    }
    setActiveMapQuery(trimmed);
    setLocationDisplay(trimmed);
  };

  const handleLocate = () => {
    if (isLocating) return;
    setLocationError(null);
    setSubmitted(false);

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocationError('無法取得定位，請手動輸入路段');
      setLocationDisplay('無法取得定位，請手動輸入路段');
      return;
    }

    setIsLocating(true);
    setLocationDisplay('正在取得目前位置…');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const coord = `${latitude.toFixed(5)},${longitude.toFixed(5)}`;
        locatedCoordRef.current = coord;
        setIsLocating(false);
        setLocationError(null);
        setLocationInput(coord);
        setActiveMapQuery(coord);
        setLocationDisplay(`目前座標：${latitude.toFixed(5)}, ${longitude.toFixed(5)}`);
      },
      () => {
        setIsLocating(false);
        setLocationError('無法取得定位，請手動輸入路段');
        setLocationDisplay('無法取得定位，請手動輸入路段');
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000,
      },
    );
  };

  const mapEmbedSrc = activeMapQuery
    ? buildGoogleMapsEmbedUrl(activeMapQuery, 16)
    : SAFEHER_MY_MAPS_EMBED_URL;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setPhotoName(file ? file.name : null);
  };

  const handleSubmit = () => {
    const finalLocation = locationInput.trim() || '台北市大安區';

    onSubmitReport({
      location: finalLocation,
      category,
      timeframe,
      notes: notes.trim(),
      photoName: photoName || undefined,
    });

    setSubmitted(true);
    setNotes('');
    setPhotoName(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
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
          <h1 className="font-headline text-headline-md text-on-surface">匿名回報</h1>
        </div>

        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
            lock
          </span>
          <span className="font-label text-label-sm">完全匿名</span>
        </span>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-xl">
        {/* Privacy Reassurance Card */}
        <section
          aria-label="隱私保護說明"
          className="rounded-xl bg-mint-soft border border-outline-variant/40 p-gutter-md flex items-start gap-gutter-md"
        >
          <span className="w-9 h-9 rounded-full bg-surface-bright text-primary inline-flex items-center justify-center shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              verified_user
            </span>
          </span>
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-label text-label-lg text-on-primary-container">
              不記錄個人身分與裝置資訊
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              回報內容將先經審核機制確認資訊品質，再共享至周邊安全地圖，協助更多夥伴提前留意。
            </p>
          </div>
        </section>

        {/* Step 1: Location Picker */}
        <section aria-label="回報地點" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">1. 確認地點位置</h2>
            <button
              type="button"
              onClick={handleLocate}
              disabled={isLocating}
              aria-label="取得同意並進行即時定位"
              className="inline-flex items-center gap-gutter-xs text-primary font-label text-label-sm hover:underline cursor-pointer disabled:opacity-60 disabled:cursor-wait"
            >
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                my_location
              </span>
              <span>{isLocating ? '定位中…' : '允許即時定位'}</span>
            </button>
          </div>

          <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-md shadow-sm flex flex-col gap-gutter-md">
            <div className="relative w-full h-56 rounded-lg overflow-hidden border border-outline-variant/40 bg-surface-container-low">
              <iframe
                key={mapEmbedSrc}
                title={activeMapQuery ? 'SafeHer 匿名回報 Google Maps 定位地圖' : 'SafeHer 匿名回報 Google 我的地圖'}
                src={mapEmbedSrc}
                width="100%"
                height="100%"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>

            <div className="flex flex-col gap-gutter-sm px-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    目前標記位置
                  </span>
                  <span
                    className={`font-label text-label-lg truncate ${
                      locationError ? 'text-error' : 'text-on-surface'
                    }`}
                  >
                    {locationDisplay}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => locationInputRef.current?.focus()}
                  className="shrink-0 inline-flex items-center gap-gutter-xs rounded-full bg-surface-container text-on-surface px-gutter-md py-gutter-xs transition duration-120 ease-out hover:bg-mint-soft active:scale-95 cursor-pointer"
                >
                  <span className="font-label text-label-sm">微調位置</span>
                </button>
              </div>
              <input
                ref={locationInputRef}
                type="text"
                value={locationInput}
                onChange={(e) => handleLocationInput(e.target.value)}
                onKeyDown={handleLocationKeyDown}
                aria-label="輸入回報地點或路段"
                placeholder="點選地圖標記、輸入路段或點右上方即時定位"
                className="w-full rounded-lg bg-surface-container-low border border-outline-variant/50 px-gutter-md py-gutter-xs font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {locationError && (
                <p role="alert" className="font-label text-label-sm text-error">
                  {locationError}
                </p>
              )}
            </div>
          </article>
        </section>

        {/* Step 2: Report Category */}
        <section aria-label="選擇回報類型" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">2. 選擇疑慮類型</h2>
            <span className="font-label text-label-sm text-on-surface-variant">可單選最符合項目</span>
          </div>

          <div className="grid grid-cols-2 gap-gutter-md items-stretch" role="radiogroup" aria-label="疑慮類型">
            {REPORT_CATEGORIES.map((item) => {
              const selected = category === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setCategory(item.id);
                    setSubmitted(false);
                  }}
                  className={`h-full rounded-lg p-gutter-md flex flex-col items-start gap-gutter-sm text-left transition duration-120 ease-out active:scale-95 cursor-pointer ${
                    selected
                      ? 'bg-primary-container border-2 border-primary'
                      : 'bg-surface-bright border border-outline-variant/50 hover:bg-mint-soft'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-md ${
                      selected ? 'bg-surface-bright shadow-sm' : item.iconBgClass
                    } ${item.iconTextClass} inline-flex items-center justify-center`}
                  >
                    <span className="material-symbols-outlined text-title-lg material-fill" aria-hidden="true">
                      {item.icon}
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-title text-title-md ${
                        selected ? 'text-on-primary-container' : 'text-on-surface'
                      }`}
                    >
                      {item.title}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant">
                      {item.subtitle}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 3: Time & Description */}
        <section aria-label="發生時段與補充說明" className="flex flex-col gap-gutter-md">
          <h2 className="font-title text-title-md text-on-surface px-gutter-xs">
            3. 發生時段與補充說明
          </h2>

          <div className="flex flex-wrap items-center gap-gutter-sm" role="radiogroup" aria-label="發生時段">
            {TIMEFRAMES.map((t) => {
              const selected = timeframe === t;
              return (
                <button
                  key={t}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => {
                    setTimeframe(t);
                    setSubmitted(false);
                  }}
                  className={`rounded-full px-gutter-lg py-gutter-xs font-label text-label-sm transition duration-120 ease-out active:scale-95 whitespace-nowrap cursor-pointer ${
                    selected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-bright border border-outline-variant/60 text-on-surface-variant hover:bg-mint-soft'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-surface-bright border border-outline-variant/50 p-gutter-md shadow-sm flex flex-col gap-gutter-md">
            <label htmlFor="report-notes" className="sr-only">
              現場狀況補充說明
            </label>
            <textarea
              id="report-notes"
              rows={3}
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setSubmitted(false);
              }}
              placeholder="簡短描述現場狀況（選填，請勿填寫個人姓名或聯絡方式）"
              className="w-full border-0 bg-transparent p-0 font-body text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-0 resize-none"
            />

            <div className="border-t border-outline-variant/40 pt-gutter-sm flex items-center justify-between gap-gutter-sm">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-gutter-sm rounded-full bg-surface-container-low text-on-surface px-gutter-md py-gutter-xs transition duration-120 ease-out hover:bg-mint-soft active:scale-95 cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md text-primary" aria-hidden="true">
                  add_a_photo
                </span>
                <span className="font-label text-label-sm truncate max-w-[140px]">
                  {photoName || '附上環境照片'}
                </span>
              </button>
              <span className="font-label text-label-sm text-on-surface-variant whitespace-nowrap">
                自動清除定位資訊
              </span>
            </div>
          </div>
        </section>

        {/* Submit Confirmation Feedback */}
        {submitted && (
          <div
            role="status"
            className="rounded-xl bg-sunny-soft border border-outline-variant/40 p-gutter-md flex items-center justify-between gap-gutter-md"
          >
            <div className="flex items-center gap-gutter-md">
              <span className="w-9 h-9 rounded-full bg-surface-bright text-primary inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  check_circle
                </span>
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-tertiary-container">
                  已收到您的匿名回報
                </span>
                <span className="font-body text-body-md text-on-tertiary-container">
                  審核機制確認後，將盡快更新至周邊安全地圖與數據中心。
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('data-center')}
              className="shrink-0 font-label text-label-sm text-primary underline whitespace-nowrap cursor-pointer"
            >
              看統計
            </button>
          </div>
        )}

        {/* Submit CTA */}
        <footer className="flex flex-col gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={handleSubmit}
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md shadow-md transition duration-120 ease-out hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              send
            </span>
            <span className="font-label text-label-lg">匿名提交回報</span>
          </button>
          <p className="font-label text-label-sm text-on-surface-variant text-center">
            若遇緊急危險，請立即撥打 110 或前往鄰近安心庇護點
          </p>
        </footer>
      </main>
    </>
  );
}

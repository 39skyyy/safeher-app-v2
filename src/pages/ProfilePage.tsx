import { useState } from 'react';
import { REPORT_CATEGORIES } from '../data/safeherData';
import type { AnonymousReport, PageId, UserSettings } from '../types';

interface ProfilePageProps {
  reports: AnonymousReport[];
  completedScenarioCount: number;
  settings: UserSettings;
  onUpdateSettings: (patch: Partial<UserSettings>) => void;
  onRequestLocationConsent: () => void;
  onOpenEmergency: () => void;
  onOpenNotifications: () => void;
  onNavigate: (page: PageId) => void;
}

function ToggleSwitch({
  checked,
  label,
  onToggle,
}: {
  checked: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onToggle}
      className={`w-12 h-7 rounded-full p-gutter-xs flex items-center transition duration-120 ease-out shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 ${
        checked ? 'bg-primary justify-end' : 'bg-surface-container-highest justify-start'
      }`}
    >
      <span className="w-5 h-5 rounded-full bg-surface-bright shadow-sm" />
    </button>
  );
}

const CATEGORY_LABEL_MAP = Object.fromEntries(
  REPORT_CATEGORIES.map((c) => [c.id, c.title]),
) as Record<string, string>;

export function ProfilePage({
  reports,
  completedScenarioCount,
  settings,
  onUpdateSettings,
  onRequestLocationConsent,
  onOpenEmergency,
  onOpenNotifications,
  onNavigate,
}: ProfilePageProps) {
  const [showReports, setShowReports] = useState(false);

  const handleToggleLocationPermission = () => {
    if (settings.locationConsent === 'granted') {
      onUpdateSettings({ locationConsent: 'denied' });
    } else {
      onRequestLocationConsent();
    }
  };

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

      <main className="px-page-margin flex flex-col gap-gutter-lg pt-gutter-sm">
        {/* User Identity Card */}
        <section aria-label="個人資料">
          <article className="rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <div className="w-14 h-14 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center shadow-sm shrink-0">
                  <span className="font-headline text-headline-md">安</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <h1 className="font-headline text-headline-md text-on-surface">林小安</h1>
                    <span
                      role="status"
                      className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-primary-container text-on-primary-container whitespace-nowrap"
                    >
                      <span className="font-label text-label-sm">守護夥伴</span>
                    </span>
                  </div>
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    已同行守護 128 天
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-outline-variant/40">
              <div className="rounded-lg bg-surface-container-low p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">匿名回報貢獻</span>
                <span className="font-title text-title-lg text-primary tabular-nums">
                  {8 + reports.length} 次
                </span>
              </div>
              <div className="rounded-lg bg-lavender-soft p-gutter-md flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-on-surface-variant">完成情境練習</span>
                <span className="font-title text-title-lg text-secondary tabular-nums">
                  {Math.max(3, completedScenarioCount)} 單元
                </span>
              </div>
            </div>
          </article>
        </section>

        {/* Emergency Contacts & Live Location */}
        <section aria-label="緊急聯絡人與即時分享" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">緊急聯絡人</h2>
            <button
              type="button"
              onClick={onOpenEmergency}
              className="inline-flex items-center gap-gutter-xs text-primary font-label text-label-sm hover:underline cursor-pointer"
            >
              <span>管理聯絡人</span>
            </button>
          </div>

          <article className="rounded-xl bg-sunny-soft border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-surface-bright text-primary inline-flex items-center justify-center shrink-0 shadow-sm">
                  <span className="material-symbols-outlined text-title-md material-fill" aria-hidden="true">
                    share_location
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-title text-title-md text-on-tertiary-container">
                    夜間返家自動分享位置
                  </span>
                  <span className="font-label text-label-sm text-on-tertiary-container">
                    已設定 2 位信任聯絡人：媽媽、小晴
                  </span>
                </div>
              </div>
              <ToggleSwitch
                checked={settings.nightAutoShare}
                label="切換夜間返家自動分享位置"
                onToggle={() => onUpdateSettings({ nightAutoShare: !settings.nightAutoShare })}
              />
            </div>

            <button
              type="button"
              onClick={() => onNavigate('safety-map')}
              className="w-full inline-flex items-center justify-between gap-gutter-sm rounded-lg bg-surface-bright/80 border border-outline-variant/40 px-gutter-md py-gutter-sm text-primary hover:bg-surface-bright transition duration-120 ease-out cursor-pointer"
            >
              <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  my_location
                </span>
                <span>在安全地圖查看即時分享位置</span>
              </span>
              <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </article>
        </section>

        {/* My Saved Routes & Reports */}
        <section aria-label="我的安心紀錄" className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-on-surface px-gutter-xs">我的安心紀錄</h2>

          <div className="rounded-xl bg-surface-bright border border-outline-variant/40 shadow-sm divide-y divide-outline-variant/40 overflow-hidden">
            <button
              type="button"
              onClick={() => onNavigate('safety-map')}
              className="w-full text-left p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-mint-soft transition duration-120 ease-out cursor-pointer"
            >
              <div className="flex items-center gap-gutter-md min-w-0">
                <span className="w-10 h-10 rounded-full bg-mint-soft text-primary inline-flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    route
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <span className="font-title text-title-md text-on-surface">常用安心路線</span>
                  <span className="font-label text-label-sm text-on-surface-variant truncate">
                    忠孝復興站 → 家 等 2 條路線
                  </span>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant shrink-0" aria-hidden="true">
                chevron_right
              </span>
            </button>

            <div>
              <button
                type="button"
                aria-expanded={showReports}
                onClick={() => setShowReports((prev) => !prev)}
                className="w-full text-left p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-mint-soft transition duration-120 ease-out cursor-pointer"
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <span className="w-10 h-10 rounded-full bg-lavender-soft text-secondary inline-flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      campaign
                    </span>
                  </span>
                  <div className="flex flex-col gap-gutter-xs min-w-0">
                    <span className="font-title text-title-md text-on-surface">我的匿名回報紀錄</span>
                    <span className="font-label text-label-sm text-on-surface-variant truncate">
                      {reports.length > 0
                        ? `本機已紀錄 ${reports.length} 筆最新回報`
                        : '僅本人可見，已保護身分隱私'}
                    </span>
                  </div>
                </div>
                <span
                  className={`material-symbols-outlined text-on-surface-variant shrink-0 transition-transform duration-150 ${
                    showReports ? 'rotate-90 text-primary' : ''
                  }`}
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </button>

              {showReports && (
                <div className="px-gutter-md pb-gutter-md bg-surface-container-low/60 flex flex-col gap-gutter-sm pt-gutter-sm">
                  {reports.length === 0 ? (
                    <div className="flex items-center justify-between gap-gutter-sm py-gutter-xs">
                      <span className="font-body text-body-md text-on-surface-variant">
                        尚未新增本機匿名回報
                      </span>
                      <button
                        type="button"
                        onClick={() => onNavigate('anonymous-report')}
                        className="font-label text-label-sm text-primary underline shrink-0 cursor-pointer"
                      >
                        立即回報
                      </button>
                    </div>
                  ) : (
                    reports.slice(0, 5).map((r) => (
                      <div
                        key={r.id}
                        className="rounded-lg bg-surface-bright border border-outline-variant/40 px-gutter-md py-gutter-sm flex flex-col gap-gutter-xs"
                      >
                        <div className="flex items-center justify-between gap-gutter-sm">
                          <span className="font-label text-label-lg text-on-surface">
                            {CATEGORY_LABEL_MAP[r.category] || r.category}
                          </span>
                          <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                            {r.timeframe}
                          </span>
                        </div>
                        <span className="font-label text-label-sm text-on-surface-variant truncate">
                          {r.location}
                        </span>
                        {r.notes && (
                          <p className="font-body text-body-md text-on-surface">{r.notes}</p>
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Notification & Safety Preferences (All saved to localStorage) */}
        <section aria-label="安全偏好設定" className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-on-surface px-gutter-xs">偏好與通知設定</h2>

          <div className="rounded-xl bg-surface-bright border border-outline-variant/40 shadow-sm divide-y divide-outline-variant/40">
            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">即時定位權限</span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  {settings.locationConsent === 'granted'
                    ? '已授權使用即時定位（可隨時關閉）'
                    : '使用前須先取得您的同意'}
                </span>
              </div>
              <ToggleSwitch
                checked={settings.locationConsent === 'granted'}
                label="切換即時定位權限"
                onToggle={handleToggleLocationPermission}
              />
            </div>

            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">熱點接近提醒</span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  步行經過照明不足路段時震動提示
                </span>
              </div>
              <ToggleSwitch
                checked={settings.hotspotAlert}
                label="切換熱點接近提醒"
                onToggle={() => onUpdateSettings({ hotspotAlert: !settings.hotspotAlert })}
              />
            </div>

            <div className="p-gutter-md flex items-center justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-title text-title-md text-on-surface">附近新回報推播</span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  生活圈 1 公里內新增安全通報時通知
                </span>
              </div>
              <ToggleSwitch
                checked={settings.nearbyReportPush}
                label="切換附近新回報推播"
                onToggle={() => onUpdateSettings({ nearbyReportPush: !settings.nearbyReportPush })}
              />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

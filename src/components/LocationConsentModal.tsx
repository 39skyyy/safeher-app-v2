import { useEffect } from 'react';

interface LocationConsentModalProps {
  open: boolean;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onDecline: () => void;
}

export function LocationConsentModal({
  open,
  description,
  confirmLabel = '同意並定位',
  onConfirm,
  onDecline,
}: LocationConsentModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDecline();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onDecline]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="location-consent-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onDecline();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 px-page-margin"
    >
      <div className="w-full max-w-sm rounded-xl bg-surface-bright border border-outline-variant/40 shadow-xl p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-sm">
          <span className="w-10 h-10 rounded-full bg-mint-soft text-primary inline-flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              my_location
            </span>
          </span>
          <div className="flex flex-col">
            <h2 id="location-consent-title" className="font-title text-title-lg text-on-surface">
              開啟即時定位權限
            </h2>
            <span className="font-label text-label-sm text-primary">使用前須先取得您的同意</span>
          </div>
        </div>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">{description}</p>
        <div className="flex items-center gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onDecline}
            className="flex-1 rounded-full bg-surface-container text-on-surface px-gutter-md py-gutter-sm font-label text-label-lg transition duration-120 ease-out hover:bg-surface-container-high active:scale-95 cursor-pointer"
          >
            暫不允許
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-full bg-primary text-on-primary px-gutter-md py-gutter-sm font-label text-label-lg shadow-sm transition duration-120 ease-out hover:opacity-90 active:scale-95 cursor-pointer"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import type { PageId } from '../types';

interface NotificationModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

export function NotificationModal({ open, onClose, onNavigate }: NotificationModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notifications-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 px-page-margin"
    >
      <div className="w-full max-w-sm rounded-xl bg-surface-bright border border-outline-variant/40 shadow-xl p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded-full bg-mint-soft text-primary inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                notifications
              </span>
            </span>
            <h2 id="notifications-modal-title" className="font-title text-title-lg text-on-surface">
              安心通知
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉通知"
            className="w-9 h-9 rounded-full bg-surface-container-low text-on-surface-variant inline-flex items-center justify-center hover:bg-surface-container transition duration-120 ease-out cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('safety-map');
            }}
            className="w-full text-left rounded-lg bg-sunny-soft/70 hover:bg-sunny-soft border border-outline-variant/40 p-gutter-md flex flex-col gap-gutter-xs transition duration-120 ease-out cursor-pointer"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-on-tertiary-container">
                捷運忠孝復興站 2號出口
              </span>
              <span className="font-mono text-mono-sm text-on-tertiary-container tabular-nums shrink-0">
                15分鐘前
              </span>
            </div>
            <p className="font-body text-body-md text-on-tertiary-container">
              照明修復完成，已有 12 位夥伴確認夜間能見度良好。
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('data-center');
            }}
            className="w-full text-left rounded-lg bg-surface-container-low hover:bg-mint-soft border border-outline-variant/40 p-gutter-md flex flex-col gap-gutter-xs transition duration-120 ease-out cursor-pointer"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-on-surface">
                大安路一段 49 巷口
              </span>
              <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums shrink-0">
                2小時前
              </span>
            </div>
            <p className="font-body text-body-md text-on-surface-variant">
              匿名回報路燈閃爍，已通報工務單位排程檢修。
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}

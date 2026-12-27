import { useEffect, useRef, useState } from 'react';
import { INITIAL_EMERGENCY_CONTACTS } from '../data/safeherData';
import type { EmergencyContact } from '../types';

interface EmergencyModalProps {
  open: boolean;
  onClose: () => void;
  contacts?: EmergencyContact[];
}

const TONE_CLASSES: Record<
  EmergencyContact['tone'],
  { hoverBg: string; iconBg: string; iconText: string; badgeBg: string; badgeText: string }
> = {
  error: {
    hoverBg: 'hover:bg-blush-soft',
    iconBg: 'bg-blush-soft',
    iconText: 'text-error',
    badgeBg: 'bg-blush-soft',
    badgeText: 'text-error',
  },
  sunny: {
    hoverBg: 'hover:bg-sunny-soft',
    iconBg: 'bg-sunny-soft',
    iconText: 'text-on-tertiary-container',
    badgeBg: 'bg-sunny-soft',
    badgeText: 'text-on-tertiary-container',
  },
  primary: {
    hoverBg: 'hover:bg-mint-soft',
    iconBg: 'bg-primary-container',
    iconText: 'text-primary',
    badgeBg: 'bg-primary-container',
    badgeText: 'text-primary',
  },
  secondary: {
    hoverBg: 'hover:bg-lavender-soft',
    iconBg: 'bg-lavender-soft',
    iconText: 'text-secondary',
    badgeBg: 'bg-lavender-soft',
    badgeText: 'text-secondary',
  },
};

export function EmergencyModal({
  open,
  onClose,
  contacts = INITIAL_EMERGENCY_CONTACTS,
}: EmergencyModalProps) {
  const [customPhone, setCustomPhone] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const cleanPhone = customPhone.replace(/[^0-9+*#]/g, '');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-on-surface/40 px-page-margin"
    >
      <div className="w-full max-w-sm rounded-xl bg-surface-bright border border-outline-variant/40 shadow-xl p-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-9 h-9 rounded-full bg-blush-soft text-error inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-title-md material-fill" aria-hidden="true">
                call
              </span>
            </span>
            <h2 id="emergency-modal-title" className="font-title text-title-lg text-on-surface">
              緊急聯絡電話
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉緊急聯絡選單"
            className="w-9 h-9 rounded-full bg-surface-container-low text-on-surface-variant inline-flex items-center justify-center hover:bg-surface-container transition duration-120 ease-out cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-gutter-sm">
          {contacts.map((contact) => {
            const tone = TONE_CLASSES[contact.tone];
            return (
              <a
                key={contact.id}
                href={`tel:${contact.phone}`}
                className={`rounded-lg bg-surface-container-low ${tone.hoverBg} border border-outline-variant/40 p-gutter-md flex items-center justify-between gap-gutter-sm transition duration-120 ease-out`}
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <span
                    className={`w-10 h-10 rounded-full ${tone.iconBg} ${tone.iconText} inline-flex items-center justify-center shrink-0`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {contact.icon}
                    </span>
                  </span>
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-on-surface truncate">
                      {contact.name}
                    </span>
                    <span
                      className={
                        contact.displayPhone
                          ? 'font-mono text-mono-sm text-on-surface-variant tabular-nums'
                          : 'font-label text-label-sm text-on-surface-variant'
                      }
                    >
                      {contact.subtitle}
                    </span>
                  </div>
                </div>
                <span
                  className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full ${tone.badgeBg} ${tone.badgeText} whitespace-nowrap shrink-0`}
                >
                  {contact.badgeLabel}
                </span>
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-gutter-sm pt-gutter-xs border-t border-outline-variant/40">
          <input
            ref={inputRef}
            type="tel"
            value={customPhone}
            onChange={(e) => setCustomPhone(e.target.value)}
            placeholder="輸入自訂緊急電話..."
            aria-label="輸入自訂緊急電話"
            className="flex-1 min-w-0 rounded-full bg-surface-container-low border border-outline-variant/50 px-gutter-md py-gutter-sm font-body text-body-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {cleanPhone ? (
            <a
              href={`tel:${cleanPhone}`}
              aria-label="撥打自訂電話"
              className="w-10 h-10 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0 shadow-sm hover:opacity-90 active:scale-95 transition duration-120 ease-out"
            >
              <span className="material-symbols-outlined text-title-md material-fill" aria-hidden="true">
                call
              </span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => inputRef.current?.focus()}
              aria-label="撥打自訂電話"
              className="w-10 h-10 rounded-full bg-primary text-on-primary inline-flex items-center justify-center shrink-0 shadow-sm hover:opacity-90 active:scale-95 transition duration-120 ease-out cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md material-fill" aria-hidden="true">
                call
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

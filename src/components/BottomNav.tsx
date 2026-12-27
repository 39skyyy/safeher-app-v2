import type { PageId } from '../types';

interface BottomNavProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenEmergency: () => void;
}

export function BottomNav({ currentPage, onNavigate, onOpenEmergency }: BottomNavProps) {
  const isHome = currentPage === 'home';
  const isMap = currentPage === 'safety-map';
  const isReport = currentPage === 'anonymous-report';
  const isProfile = currentPage === 'profile';

  const navItemClass = (active: boolean) =>
    `flex flex-col items-center gap-gutter-xs px-gutter-sm py-gutter-xs min-w-[48px] transition duration-120 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full ${
      active ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
    }`;

  return (
    <nav
      aria-label="主要導覽"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-32px)] max-w-md"
    >
      <div className="rounded-full bg-surface-bright border border-outline-variant/50 shadow-lg px-gutter-md py-gutter-sm flex items-center justify-around">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          aria-current={isHome ? 'page' : undefined}
          className={navItemClass(isHome)}
        >
          <span
            className={`material-symbols-outlined text-headline-md ${isHome ? 'material-fill' : ''}`}
            aria-hidden="true"
          >
            home
          </span>
          <span className="font-label text-label-sm whitespace-nowrap">首頁</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('safety-map')}
          aria-current={isMap ? 'page' : undefined}
          className={navItemClass(isMap)}
        >
          <span
            className={`material-symbols-outlined text-headline-md ${isMap ? 'material-fill' : ''}`}
            aria-hidden="true"
          >
            map
          </span>
          <span className="font-label text-label-sm whitespace-nowrap">地圖</span>
        </button>

        <button
          type="button"
          onClick={onOpenEmergency}
          aria-label="緊急聯絡電話"
          aria-haspopup="dialog"
          className="w-12 h-12 rounded-full bg-primary text-on-primary shadow-md flex items-center justify-center transition duration-120 ease-out hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-headline-md material-fill" aria-hidden="true">
            call
          </span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('anonymous-report')}
          aria-current={isReport ? 'page' : undefined}
          className={navItemClass(isReport)}
        >
          <span
            className={`material-symbols-outlined text-headline-md ${isReport ? 'material-fill' : ''}`}
            aria-hidden="true"
          >
            campaign
          </span>
          <span className="font-label text-label-sm whitespace-nowrap">回報</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('profile')}
          aria-current={isProfile ? 'page' : undefined}
          className={navItemClass(isProfile)}
        >
          <span
            className={`material-symbols-outlined text-headline-md ${isProfile ? 'material-fill' : ''}`}
            aria-hidden="true"
          >
            person
          </span>
          <span className="font-label text-label-sm whitespace-nowrap">我的</span>
        </button>
      </div>
    </nav>
  );
}

import { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { SCENARIOS } from '../data/safeherData';
import type { PageId } from '../types';

interface ScenarioSimPageProps {
  completedIds: string[];
  onCompleteScenario: (scenarioId: string) => void;
  onNavigate: (page: PageId) => void;
}

export function ScenarioSimPage({
  completedIds,
  onCompleteScenario,
  onNavigate,
}: ScenarioSimPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);

  const scenario = SCENARIOS[currentIndex];
  const selectedOption = scenario.options.find((opt) => opt.id === selectedOptionId) || null;
  const totalCount = SCENARIOS.length;
  const completedCount = completedIds.length;
  const pct = Math.round((completedCount / totalCount) * 100);
  const badgeText = `${String(completedCount).padStart(2, '0')} / ${String(totalCount).padStart(2, '0')}`;

  const handleSelectTopic = (index: number) => {
    setCurrentIndex(index);
    setSelectedOptionId(null);
  };

  const handleSelectOption = (optionId: string) => {
    setSelectedOptionId(optionId);
    onCompleteScenario(scenario.id);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalCount);
    setSelectedOptionId(null);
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
          <h1 className="font-headline text-headline-md text-on-surface">情境模擬</h1>
        </div>

        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container tabular-nums shrink-0"
        >
          <span className="font-mono text-mono-sm">{badgeText}</span>
        </span>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-lg">
        {/* Learning Progress Summary */}
        <section aria-label="自我保護練習進度">
          <article className="rounded-xl bg-surface-bright border border-outline-variant/40 p-gutter-md shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between gap-gutter-sm">
              <span className="font-title text-title-md text-on-surface">自我保護與共同守護</span>
              <span className="font-mono text-mono-sm text-primary tabular-nums whitespace-nowrap">
                {completedCount} / {totalCount} 單元 · {pct}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </article>
        </section>

        {/* Scenario Topic Pills */}
        <div
          className="flex items-center gap-gutter-sm overflow-x-auto pb-gutter-xs no-scrollbar"
          role="tablist"
          aria-label="模擬主題"
        >
          {SCENARIOS.map((item, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleSelectTopic(idx)}
                className={`shrink-0 rounded-full px-gutter-lg py-gutter-xs font-label text-label-sm transition duration-120 ease-out active:scale-95 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-bright border border-outline-variant/60 text-on-surface-variant hover:bg-mint-soft'
                }`}
              >
                {item.topicLabel}
              </button>
            );
          })}
        </div>

        {/* Scenario Story Card */}
        <section aria-label="情境描述">
          <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 overflow-hidden shadow-sm flex flex-col">
            {scenario.image ? (
              <SafeImage
                key={scenario.id}
                src={scenario.image}
                alt={scenario.imageAlt || scenario.title}
                fallbackIcon={scenario.accentIcon}
                className="w-full h-44 object-cover rounded-t-xl"
              />
            ) : (
              <div className="w-full h-36 bg-gradient-to-br from-mint-soft via-lavender-soft to-surface-container flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-surface-bright/90 text-primary shadow-sm flex items-center justify-center">
                  <span className="material-symbols-outlined text-display-lg-mobile material-fill" aria-hidden="true">
                    {scenario.accentIcon}
                  </span>
                </span>
              </div>
            )}
            <div className="p-gutter-lg flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-mint-soft text-primary whitespace-nowrap">
                  {scenario.kicker}
                </span>
                <span className="font-mono text-mono-sm text-on-surface-variant tabular-nums">
                  {scenario.time}
                </span>
              </div>
              <h2 className="font-title text-title-md text-on-surface text-balance">
                {scenario.title}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                {scenario.description}
              </p>
            </div>
          </article>
        </section>

        {/* Interactive Choices */}
        <section aria-label="應變選擇" className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-md text-on-surface px-gutter-xs">選擇你的應對方式</h2>

          <div className="flex flex-col gap-gutter-sm" role="radiogroup" aria-label="應對選項">
            {scenario.options.map((opt) => {
              const selected = opt.id === selectedOptionId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => handleSelectOption(opt.id)}
                  className={`w-full text-left rounded-xl p-gutter-md flex items-center gap-gutter-md transition duration-120 ease-out active:scale-95 cursor-pointer ${
                    selected
                      ? 'bg-primary-container border-2 border-primary'
                      : 'bg-surface-bright border border-outline-variant/50 hover:bg-mint-soft'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-full ${opt.iconBgClass} ${opt.iconTextClass} inline-flex items-center justify-center shrink-0`}
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {opt.icon}
                    </span>
                  </span>
                  <span className="font-body text-body-md text-on-surface">{opt.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Professional Advice Feedback Card */}
        <section aria-label="專業建議">
          <article className="rounded-xl bg-sunny-soft border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-on-tertiary-container" aria-hidden="true">
                tips_and_updates
              </span>
              <span className="font-title text-title-md text-on-tertiary-container">
                {selectedOption ? selectedOption.adviceTitle : '等待您的選擇'}
              </span>
            </div>
            <p className="font-body text-body-md text-on-tertiary-container text-pretty">
              {selectedOption
                ? selectedOption.adviceBody
                : '請從上方選擇一個應對方式，系統將顯示對應的安全建議與解析。'}
            </p>
          </article>
        </section>

        <footer>
          <button
            type="button"
            onClick={handleNext}
            className="w-full inline-flex items-center justify-center gap-gutter-sm rounded-full bg-primary text-on-primary px-gutter-xl py-gutter-md shadow-md transition duration-120 ease-out hover:opacity-90 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 cursor-pointer"
          >
            <span className="font-label text-label-lg">下一個情境練習</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </footer>
      </main>
    </>
  );
}

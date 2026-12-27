import { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { BYSTANDER_PRINCIPLES, DESIGN_IMAGES, SAFETY_ARTICLES } from '../data/safeherData';
import type { PageId } from '../types';

interface SafetyGuidePageProps {
  onNavigate: (page: PageId) => void;
}

export function SafetyGuidePage({ onNavigate }: SafetyGuidePageProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [expandedArticleId, setExpandedArticleId] = useState<string | null>(null);

  const selectedPrinciple = BYSTANDER_PRINCIPLES.find((p) => p.id === expandedId) || null;

  const togglePrinciple = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const toggleArticle = (id: string) => {
    setExpandedArticleId((prev) => (prev === id ? null : id));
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
          <h1 className="font-headline text-headline-md text-on-surface">安全指南</h1>
        </div>

        <span
          role="status"
          className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded-full bg-primary-container text-on-primary-container whitespace-nowrap shrink-0"
        >
          <span className="font-label text-label-sm">共同守護</span>
        </span>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-lg">
        {/* Intro Banner */}
        <section aria-label="旁觀者指南介紹">
          <article className="w-full rounded-xl bg-surface-bright border border-outline-variant/40 overflow-hidden shadow-sm flex flex-col">
            <SafeImage
              src={DESIGN_IMAGES.guideBystander}
              alt="兩位女性在街道上溫暖互動互相陪伴的插畫"
              fallbackIcon="diversity_3"
              className="w-full h-40 object-cover"
            />
            <div className="p-gutter-lg flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-md text-on-surface">旁觀者介入 4 原則</h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                在確保自身安全的前提下，透過溫和且機警的行動，為需要幫助的夥伴創造脫身空間。
              </p>
            </div>
          </article>
        </section>

        {/* 4 Expandable Bystander Intervention Methods */}
        <section aria-label="安全介入方法" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">實用協助方式</h2>
            <span className="font-label text-label-sm text-on-surface-variant">點選展開查看說明</span>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            {BYSTANDER_PRINCIPLES.map((item) => {
              const isOpen = expandedId === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-xl transition duration-120 ease-out overflow-hidden ${
                    isOpen
                      ? 'bg-primary-container border-2 border-primary'
                      : 'bg-surface-bright border border-outline-variant/50'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => togglePrinciple(item.id)}
                    className={`w-full text-left p-gutter-md flex items-start justify-between gap-gutter-md transition duration-120 ease-out cursor-pointer ${
                      isOpen ? '' : 'hover:bg-mint-soft'
                    }`}
                  >
                    <div className="flex items-start gap-gutter-md min-w-0">
                      <span
                        className={`w-10 h-10 rounded-md ${item.iconBgClass} ${item.iconTextClass} inline-flex items-center justify-center shrink-0`}
                      >
                        <span className="material-symbols-outlined text-title-md material-fill" aria-hidden="true">
                          {item.icon}
                        </span>
                      </span>
                      <div className="flex flex-col gap-gutter-xs min-w-0">
                        <h3
                          className={`font-title text-title-md ${
                            isOpen ? 'text-on-primary-container' : 'text-on-surface'
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="font-body text-body-md text-on-surface-variant">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`material-symbols-outlined text-on-surface-variant shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                      aria-hidden="true"
                    >
                      expand_more
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-gutter-md pb-gutter-md pt-gutter-xs border-t border-primary/15 flex flex-col gap-gutter-sm">
                      <div className="rounded-lg bg-surface-bright/85 p-gutter-md flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm text-primary">
                          行動步驟
                        </span>
                        <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface list-disc pl-4">
                          {item.steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Phrase Highlight Card */}
        <section aria-label="示範話術">
          <article className="rounded-xl bg-sunny-soft border border-outline-variant/40 p-gutter-lg shadow-sm flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-title-md text-on-tertiary-container" aria-hidden="true">
                chat_bubble
              </span>
              <span className="font-title text-title-md text-on-tertiary-container">
                {selectedPrinciple ? selectedPrinciple.detailTitle : '等待點選協助方式'}
              </span>
            </div>
            <p className="font-body text-body-md text-on-tertiary-container text-pretty">
              {selectedPrinciple
                ? selectedPrinciple.detailScript
                : '請點選上方任一旁觀者協助方式，展開說明並查看對應的示範話術與行動原則。'}
            </p>
          </article>
        </section>

        {/* Quick Safety Tips Articles */}
        <section aria-label="精選安全小知識" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between px-gutter-xs">
            <h2 className="font-title text-title-md text-on-surface">精選安全知識</h2>
            <span className="font-label text-label-sm text-primary">每週更新</span>
          </div>

          <div className="rounded-xl bg-surface-bright border border-outline-variant/40 shadow-sm divide-y divide-outline-variant/40 overflow-hidden">
            {SAFETY_ARTICLES.map((article) => {
              const isOpen = expandedArticleId === article.id;
              return (
                <div key={article.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleArticle(article.id)}
                    className="w-full text-left p-gutter-md flex items-center justify-between gap-gutter-md hover:bg-mint-soft transition duration-120 ease-out cursor-pointer"
                  >
                    <div className="flex items-center gap-gutter-md min-w-0">
                      <span
                        className={`w-10 h-10 rounded-full ${article.iconBgClass} ${article.iconTextClass} inline-flex items-center justify-center shrink-0`}
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          {article.icon}
                        </span>
                      </span>
                      <div className="flex flex-col gap-gutter-xs min-w-0">
                        <span className="font-title text-title-md text-on-surface">
                          {article.title}
                        </span>
                        <span className="font-label text-label-sm text-on-surface-variant">
                          {article.meta}
                        </span>
                      </div>
                    </div>
                    <span
                      className={`material-symbols-outlined text-on-surface-variant shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-90 text-primary' : ''
                      }`}
                      aria-hidden="true"
                    >
                      chevron_right
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-gutter-md pb-gutter-md bg-surface-container-low/60">
                      <ul className="flex flex-col gap-gutter-xs pt-gutter-sm font-body text-body-md text-on-surface list-disc pl-5">
                        {article.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </>
  );
}

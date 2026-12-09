import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { INSIGHTS, InsightArticle } from '../data/siteData';

interface InsightsPageProps {
  onSelectInsight: (article: InsightArticle) => void;
}

const CATEGORIES = [
  'All Briefs',
  'Structural Engineering',
  'Industrial Steel',
  'Civil Infrastructure',
  'Interiors & PMO',
  'Safety & Governance',
] as const;

export function InsightsPage({ onSelectInsight }: InsightsPageProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All Briefs');

  const filtered =
    activeCategory === 'All Briefs'
      ? INSIGHTS
      : INSIGHTS.filter((article) => article.category === activeCategory);

  const leadBrief = filtered[0];
  const gridBriefs = filtered.slice(1);

  return (
    <div className="pt-28 pb-24 bg-white dark:bg-[#050810]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
            Technical Perspectives &amp; Field Notes
          </p>
          <h1
            className="font-display font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
          >
            Field-tested analysis from active civil, structural, and steel sites.
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Illustrated technical notes authored by Focal Point practice engineers examining coastal piling, long-span portal trusses, stormwater road corridors, executive fit-outs, and zero-incident site safety.
          </p>
        </div>

        {/* Category Hairline Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technical insights by discipline"
          className="flex items-center gap-6 overflow-x-auto no-scrollbar border-b border-slate-200 dark:border-slate-800"
        >
          {CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`relative min-h-[44px] pb-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'text-[#14367D] dark:text-[#60A5FA] font-semibold'
                    : 'text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-100'
                }`}
              >
                {category}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-px h-[2px] bg-[#14367D] dark:bg-[#60A5FA] transition-transform duration-150 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Lead Illustrated Brief Split Plate */}
        {leadBrief && (
          <article className="border-b border-slate-200 dark:border-slate-800 pb-14">
            <button
              type="button"
              onClick={() => onSelectInsight(leadBrief)}
              className="group w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B8FD6]"
            >
              <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
                <img
                  src={leadBrief.coverImage}
                  alt={leadBrief.imageCaption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/85 to-transparent pointer-events-none"
                />
                <p className="absolute bottom-3 left-4 right-4 text-xs text-slate-200">
                  {leadBrief.imageCaption}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-1">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#14367D] dark:text-[#60A5FA]">
                      Featured Brief
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{leadBrief.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadBrief.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadBrief.readTime}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 group-hover:text-[#14367D] dark:group-hover:text-[#60A5FA] transition-colors text-balance">
                    {leadBrief.title}
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {leadBrief.excerpt}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-3 gap-4 pt-5 border-t border-slate-200 dark:border-slate-800">
                    {leadBrief.specs.map((spec) => (
                      <div key={spec.label} className="space-y-1">
                        <div className="font-mono-tabular text-lg font-semibold text-[#14367D] dark:text-[#60A5FA]">
                          {spec.value}
                        </div>
                        <div className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">
                          {spec.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {leadBrief.author}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                      <span>Read Full Brief</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            </button>
          </article>
        )}

        {/* Illustrated Editorial 2-Column Archive */}
        {gridBriefs.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-14">
            {gridBriefs.map((article) => (
              <article key={article.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectInsight(article)}
                  className="w-full h-full text-left flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B8FD6]"
                >
                  <div className="space-y-4">
                    <div className="relative aspect-[16/10] overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <img
                        src={article.coverImage}
                        alt={article.imageCaption}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/75 to-transparent pointer-events-none"
                      />
                      <p className="absolute bottom-2.5 left-3.5 right-3.5 text-[11px] text-slate-200 truncate">
                        {article.imageCaption}
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{article.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.date}</span>
                        <span aria-hidden="true">·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50 group-hover:text-[#14367D] dark:group-hover:text-[#60A5FA] transition-colors">
                        {article.title}
                      </h2>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono-tabular text-sm font-semibold text-slate-950 dark:text-white">
                        {article.specs[0].value}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {article.specs[0].label}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14367D] dark:text-[#60A5FA] whitespace-nowrap shrink-0">
                      <span>Read Brief</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CLIENT_TESTIMONIALS,
  PROJECTS,
  ProjectItem,
} from '../data/siteData';

interface ExecutiveEndorsementsCarouselProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ExecutiveEndorsementsCarousel({
  onSelectProject,
}: ExecutiveEndorsementsCarouselProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = CLIENT_TESTIMONIALS.length;
  const active = CLIENT_TESTIMONIALS[activeIdx] || CLIENT_TESTIMONIALS[0];
  const linkedProject = PROJECTS.find((p) => p.id === active.projectId) || PROJECTS[0];

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 7600);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % total);
  };

  return (
    <section
      aria-labelledby="endorsements-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="py-20 lg:py-28 bg-[#F6F8FA] dark:bg-[#080D18] border-b border-slate-200 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Carousel Header & Accessible 44px Navigation Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
              Client Endorsements &amp; Executive Testimonials
            </p>
            <h2
              id="endorsements-heading"
              className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              Verified engineering outcomes commended by client directors.
            </h2>
          </div>

          <div className="flex items-center gap-3 self-start sm:self-auto">
            <span className="font-mono-tabular text-xs font-medium text-slate-500 dark:text-slate-400 mr-1">
              {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client endorsement"
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#050810] text-slate-800 dark:text-slate-200 hover:border-[#14367D] dark:hover:border-[#60A5FA] hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client endorsement"
              className="inline-flex items-center justify-center w-11 h-11 rounded-sm border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#050810] text-slate-800 dark:text-slate-200 hover:border-[#14367D] dark:hover:border-[#60A5FA] hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Active Stage */}
        <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050810]">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Left Quote & Executive Attribution */}
              <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between gap-8">
                <div className="space-y-5">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-semibold text-[#14367D] dark:text-[#60A5FA]">
                      {active.organization}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{active.sector}</span>
                  </div>

                  <Quote
                    className="w-7 h-7 text-[#14367D]/30 dark:text-[#60A5FA]/35"
                    aria-hidden="true"
                  />

                  <blockquote className="font-display text-lg sm:text-xl lg:text-2xl font-medium tracking-tight text-slate-950 dark:text-slate-50 leading-snug">
                    “{active.quote}”
                  </blockquote>
                </div>

                <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="space-y-1">
                    <div className="font-display text-base font-bold text-slate-950 dark:text-white">
                      {active.executiveName}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      {active.role} · {active.organization}
                    </div>
                  </div>

                  <div className="text-left sm:text-right space-y-0.5">
                    <div className="font-mono-tabular text-xl font-semibold text-[#14367D] dark:text-[#60A5FA]">
                      {active.outcomeMetric}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {active.outcomeLabel}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Commission Proof Card */}
              <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 flex flex-col justify-between bg-[#F6F8FA] dark:bg-[#080D18]">
                <div className="relative aspect-[16/10] lg:flex-1 overflow-hidden bg-slate-900">
                  <img
                    src={active.portraitOrProjectImage}
                    alt={active.projectTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/85 to-transparent pointer-events-none"
                  />
                  <p className="absolute bottom-3 left-4 right-4 text-xs font-medium text-slate-100">
                    {active.projectTitle}
                  </p>
                </div>

                <div className="p-5 sm:p-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-600 dark:text-slate-400">
                    Verified Delivery Record
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(linkedProject)}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-xs font-semibold text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Inspect Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Client Organization Switcher Rail */}
        <div
          role="tablist"
          aria-label="Select client endorsement"
          className="grid grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050810] divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800"
        >
          {CLIENT_TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIdx(idx)}
                className={`relative min-h-[56px] p-4 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#F6F8FA] dark:bg-[#0B1222] text-slate-950 dark:text-white'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-[#F6F8FA]/60 dark:hover:bg-[#080D18]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-[2px] bg-[#14367D] dark:bg-[#60A5FA] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
                <div className="font-mono-tabular text-[11px] text-[#14367D] dark:text-[#60A5FA]">
                  {String(idx + 1).padStart(2, '0')} · {item.outcomeMetric}
                </div>
                <div className="text-xs sm:text-sm font-semibold truncate mt-0.5">
                  {item.organization}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

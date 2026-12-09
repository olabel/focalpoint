import { useEffect, useState } from 'react';
import { MoveHorizontal, Pause, Play, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TRANSFORMATION_REELS } from '../data/siteData';

/**
 * Interactive Site-to-Handover Visual Transformation Showcase.
 * Animates authentic uploaded construction-phase and completed project photography
 * via an interactive curtain wipe + automated cinematic sweep.
 */
export function TransformationShowcase() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(58);
  const [isAutoSweeping, setIsAutoSweeping] = useState(true);

  const currentReel = TRANSFORMATION_REELS[activeIndex];

  useEffect(() => {
    if (!isAutoSweeping || prefersReducedMotion) return;
    let frameId: number;
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const elapsed = (timestamp - startTime) / 1000;
      // Smooth sine sweep between 18% and 82% across a 6.5s cycle
      const nextPos = 50 + Math.sin(elapsed * 0.95) * 32;
      setSliderPos(nextPos);
      frameId = window.requestAnimationFrame(animate);
    };

    frameId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(frameId);
  }, [isAutoSweeping, activeIndex, prefersReducedMotion]);

  const handleManualScrub = (value: number) => {
    setIsAutoSweeping(false);
    setSliderPos(value);
  };

  const handleSelectReel = (idx: number) => {
    setActiveIndex(idx);
    setSliderPos(58);
  };

  return (
    <section className="py-24 lg:py-32 bg-[#F6F8FA] dark:bg-[#080D18] border-b border-slate-200 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
              Execution Proof · Field Transformation
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance">
              From active civil and structural works to commissioned assets.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col sm:flex-row sm:items-center lg:justify-end gap-4">
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm">
              Drag the architectural comparison line or run the continuous transition sequence across real site progress documentation.
            </p>
          </div>
        </div>

        {/* Main Architectural Split Viewport */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050810]">
          {/* Left Stage: Interactive Dual-Layer Motion Frame */}
          <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-slate-950 select-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentReel.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative w-full h-full"
              >
                {/* Base Layer: Commissioned / Completed Asset (After) */}
                <img
                  src={currentReel.afterImage}
                  alt={`${currentReel.title} — ${currentReel.afterLabel}`}
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Top Layer Clipped by Slider: Construction Phase (Before) */}
                <div
                  className="absolute inset-0 overflow-hidden"
                  style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
                >
                  <img
                    src={currentReel.beforeImage}
                    alt={`${currentReel.title} — ${currentReel.beforeLabel}`}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                {/* Scrims for Legible Edge Captions */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-slate-950/65 to-transparent pointer-events-none"
                />

                {/* Stage Labels */}
                <div className="absolute top-4 left-4 pointer-events-none">
                  <span className="inline-block px-2.5 py-1 bg-slate-950/80 border border-white/15 text-[11px] font-mono-tabular text-slate-100">
                    Stage 01 · {currentReel.beforeLabel}
                  </span>
                </div>
                <div className="absolute top-4 right-4 pointer-events-none">
                  <span className="inline-block px-2.5 py-1 bg-[#14367D]/90 border border-white/20 text-[11px] font-mono-tabular text-white">
                    Stage 02 · {currentReel.afterLabel}
                  </span>
                </div>

                {/* Active Stage Captions at Bottom */}
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 text-white pointer-events-none">
                  <p className="text-xs sm:text-sm text-slate-200 max-w-md leading-snug">
                    {sliderPos > 50 ? currentReel.beforeCaption : currentReel.afterCaption}
                  </p>
                  <span className="font-mono-tabular text-xs text-sky-300 shrink-0">
                    {Math.round(100 - sliderPos)}% Handover View
                  </span>
                </div>

                {/* Vertical Comparison Rule + Handle */}
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 w-[2px] bg-white shadow-[0_0_16px_rgba(0,0,0,0.65)] pointer-events-none"
                  style={{ left: `${sliderPos}%` }}
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 bg-white text-slate-950 border border-slate-300 shadow-lg flex items-center justify-center">
                    <MoveHorizontal className="w-4 h-4" />
                  </div>
                </div>

                {/* Full-Overlay Accessible Range Input for Pointer & Keyboard Scrubbing */}
                <input
                  type="range"
                  min={4}
                  max={96}
                  step={0.5}
                  value={sliderPos}
                  onChange={(e) => handleManualScrub(Number(e.target.value))}
                  aria-label={`Compare ${currentReel.beforeLabel} and ${currentReel.afterLabel} for ${currentReel.title}`}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Rail: Sequence Index & Playback Controls */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 flex flex-col justify-between">
            <div className="divide-y divide-slate-200 dark:divide-slate-800">
              {TRANSFORMATION_REELS.map((reel, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => handleSelectReel(idx)}
                    className={`w-full text-left p-6 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#3B8FD6] ${
                      isActive
                        ? 'bg-[#14367D]/[0.04] dark:bg-[#3B8FD6]/[0.08]'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-900/40'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono-tabular mb-1.5">
                      <span
                        className={
                          isActive
                            ? 'text-[#14367D] dark:text-[#60A5FA] font-semibold'
                            : 'text-slate-400'
                        }
                      >
                        {reel.index} · {reel.sector}
                      </span>
                      <span className="text-slate-400">{reel.location}</span>
                    </div>
                    <h3
                      className={`font-display text-base font-bold leading-snug ${
                        isActive
                          ? 'text-slate-950 dark:text-white'
                          : 'text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      {reel.title}
                    </h3>
                    {isActive && (
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {reel.summary}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Footer Control Strip */}
            <div className="p-5 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#090F1D] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsAutoSweeping((prev) => !prev)}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {isAutoSweeping ? (
                  <>
                    <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Pause Comparison</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Animate Comparison</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsAutoSweeping(false);
                  setSliderPos(50);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Split 50/50</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

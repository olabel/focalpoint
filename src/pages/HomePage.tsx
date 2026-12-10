import { MouseEvent, useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Download,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { routeToHref } from '../data/seoRoutes';
import {
  CAPABILITIES,
  COMPANY_META,
  FIRM_METRICS,
  HERO_CHAPTERS,
  INSIGHTS,
  INSTITUTIONAL_CLIENTS,
  InsightArticle,
  LOGO_ASSET_PATH,
  MULTIDISCIPLINARY_IMPACT,
  PageRoute,
  PROJECTS,
  ProjectItem,
  SAFETY_QUALITY_STANDARDS,
} from '../data/siteData';
import { HeroVideoCanvas } from '../components/HeroVideoCanvas';
import { ThemeSwitch } from '../components/ThemeSwitch';
import { TransformationShowcase } from '../components/TransformationShowcase';
import { ExecutiveEndorsementsCarousel } from '../components/ExecutiveEndorsementsCarousel';

interface HomePageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onNavigate: (route: PageRoute) => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectInsight: (article: InsightArticle) => void;
  onOpenBrochure: () => void;
}

export function HomePage({
  isDark,
  onToggleTheme,
  onNavigate,
  onSelectProject,
  onSelectInsight,
  onOpenBrochure,
}: HomePageProps) {
  const [heroCursor, setHeroCursor] = useState({ chapter: 0, slide: 0 });
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeCapabilityIdx, setActiveCapabilityIdx] = useState(0);

  const activeChapter = heroCursor.chapter;
  const slideIdx = heroCursor.slide;
  const chapter = HERO_CHAPTERS[activeChapter] || HERO_CHAPTERS[0];
  const slides = chapter.reelImages;
  const activeSlide = slides[slideIdx % slides.length] || slides[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setHeroCursor((prev) => {
        const chapterSlides = HERO_CHAPTERS[prev.chapter]?.reelImages || [];
        const nextSlide = prev.slide + 1;
        if (nextSlide >= chapterSlides.length) {
          return {
            chapter: (prev.chapter + 1) % HERO_CHAPTERS.length,
            slide: 0,
          };
        }
        return { ...prev, slide: nextSlide };
      });
    }, 5200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleSelectChapter = (idx: number) => {
    setHeroCursor({ chapter: idx, slide: 0 });
  };

  const handlePrevSlide = () => {
    setHeroCursor((prev) => {
      if (prev.slide > 0) {
        return { ...prev, slide: prev.slide - 1 };
      }
      const prevChap = (prev.chapter - 1 + HERO_CHAPTERS.length) % HERO_CHAPTERS.length;
      return {
        chapter: prevChap,
        slide: HERO_CHAPTERS[prevChap].reelImages.length - 1,
      };
    });
  };

  const handleNextSlide = () => {
    setHeroCursor((prev) => {
      const currentSlides = HERO_CHAPTERS[prev.chapter]?.reelImages || [];
      if (prev.slide + 1 < currentSlides.length) {
        return { ...prev, slide: prev.slide + 1 };
      }
      return {
        chapter: (prev.chapter + 1) % HERO_CHAPTERS.length,
        slide: 0,
      };
    });
  };

  const handleRouteAnchor = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  const activeCapability = CAPABILITIES[activeCapabilityIdx];
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const leadProject = featuredProjects[0] || PROJECTS[0];
  const secondaryFeatured = featuredProjects.slice(1, 4);

  return (
    <div>
      {/* 1. Usability-Engineered Full-Bleed Architectural Showreel Hero */}
      <section className="relative min-h-[600px] sm:min-h-[700px] lg:min-h-[820px] h-[100svh] max-h-[940px] flex flex-col justify-end overflow-hidden bg-[#040812] text-white">
        <HeroVideoCanvas
          chapterIndex={activeChapter}
          slideIndex={slideIdx}
          isPlaying={isPlaying}
          isDark={isDark}
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6 sm:pb-9 flex flex-col justify-end gap-8 sm:gap-10">
          {/* Primary Asymmetric Focal Zone */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={chapter.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="space-y-4 sm:space-y-5"
                >
                  <p className="text-xs sm:text-sm font-medium text-sky-300 tracking-wide">
                    {chapter.discipline}
                  </p>
                  <h1
                    className="font-display font-bold tracking-tight text-white text-balance max-w-2xl"
                    style={{ fontSize: 'clamp(2.25rem, 4.9vw, 4.35rem)', lineHeight: 1.03 }}
                  >
                    {chapter.headline}
                  </h1>
                  <p className="text-sm sm:text-base lg:text-lg text-slate-200 max-w-xl leading-relaxed">
                    {chapter.summary}
                  </p>
                  <div className="pt-2 flex flex-wrap items-center gap-4 sm:gap-6">
                    <a
                      href={routeToHref(chapter.targetRoute)}
                      onClick={(e) => handleRouteAnchor(e, chapter.targetRoute)}
                      className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3 rounded-sm bg-white text-slate-950 hover:bg-slate-100 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
                    >
                      <span>{chapter.ctaLabel}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <a
                      href={routeToHref('contact')}
                      onClick={(e) => handleRouteAnchor(e, 'contact')}
                      className="inline-flex items-center gap-2 min-h-[48px] px-2 text-sm font-medium text-slate-100 hover:text-white underline underline-offset-4 decoration-white/40 hover:decoration-white whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
                    >
                      <span>Initiate a Tender Inquiry</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Quiet Proof Anchor & Frame Stepper (Hidden on compact mobile to keep CTA clean above fold) */}
            <div className="hidden sm:block lg:col-span-4 lg:border-l lg:border-white/20 lg:pl-8 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="font-mono-tabular text-3xl lg:text-[2.65rem] font-semibold text-white tracking-tight">
                    {chapter.metricValue}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-xs leading-relaxed">
                    {chapter.metricLabel}
                  </p>
                </div>

                <div className="inline-flex items-center border border-white/20 bg-slate-950/45 backdrop-blur-xs shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevSlide}
                    aria-label="Previous project photograph"
                    className="inline-flex items-center justify-center w-11 h-11 text-slate-200 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span aria-hidden="true" className="w-px h-5 bg-white/20" />
                  <button
                    type="button"
                    onClick={handleNextSlide}
                    aria-label="Next project photograph"
                    className="inline-flex items-center justify-center w-11 h-11 text-slate-200 hover:text-white hover:bg-white/15 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <p className="pt-3 border-t border-white/15 text-xs text-sky-200/90 leading-snug">
                {activeSlide.caption}
              </p>
            </div>
          </div>

          {/* Sleek Single-Row Chapter Switcher Dock */}
          <div className="pt-3 border-t border-white/20 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar max-w-full">
              {HERO_CHAPTERS.map((item, idx) => {
                const isActive = idx === activeChapter;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectChapter(idx)}
                    className={`relative min-h-[44px] px-3 sm:px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                      isActive ? 'text-white font-semibold' : 'text-slate-300/80 hover:text-white'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-3 right-3 h-[2px] bg-white/15 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    {isActive &&
                      (isPlaying ? (
                        <motion.span
                          key={`${item.id}-${slideIdx}-${isPlaying}`}
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: 5.2, ease: 'linear' }}
                          style={{ transformOrigin: 'left' }}
                          className="absolute top-0 left-3 right-3 h-[2px] bg-sky-400"
                        />
                      ) : (
                        <span
                          aria-hidden="true"
                          className="absolute top-0 left-3 right-3 h-[2px] bg-sky-400"
                        />
                      ))}
                    <span className="font-mono-tabular mr-1.5 text-sky-300">{item.index}</span>
                    <span>{item.discipline.split('·')[0].split('&')[0].trim()}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause background showreel' : 'Play background showreel'}
                className="ml-1 inline-flex items-center justify-center min-w-[44px] min-h-[44px] px-3 rounded-sm text-xs text-slate-200 hover:text-white hover:bg-white/10 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
            </div>

            <div className="hidden md:block shrink-0">
              <ThemeSwitch isDark={isDark} onToggle={onToggleTheme} variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Practice Mandate & Vertical Hairline Figures */}
      <section className="py-20 lg:py-24 bg-white dark:bg-[#050810] border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
              Focal Point Projects Limited · {COMPANY_META.rcNumber}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance leading-tight">
              {COMPANY_META.positioningStatement}
            </h2>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800">
            {FIRM_METRICS.map((item) => (
              <div key={item.label} className="p-5 sm:p-6 space-y-1.5">
                <div className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#14367D] dark:text-[#60A5FA]">
                  {item.value}
                </div>
                <div className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Interactive Sector & Discipline Showcase Stage */}
      <section className="py-24 lg:py-32 bg-[#F6F8FA] dark:bg-[#080D18] border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                Multidisciplinary Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance">
                Four integrated technical practices built for complex delivery.
              </h2>
            </div>
            <a
              href={routeToHref('capabilities')}
              onClick={(e) => handleRouteAnchor(e, 'capabilities')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Full Technical Scope</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Vertical Discipline Selector */}
            <div className="lg:col-span-5 border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
              {CAPABILITIES.map((cap, idx) => {
                const isActive = idx === activeCapabilityIdx;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    onClick={() => setActiveCapabilityIdx(idx)}
                    className={`w-full text-left py-5 px-4 transition-colors duration-150 cursor-pointer flex items-baseline justify-between gap-4 ${
                      isActive
                        ? 'bg-white dark:bg-[#0D1424] text-slate-950 dark:text-white'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono-tabular text-xs font-medium ${
                          isActive ? 'text-[#14367D] dark:text-[#60A5FA]' : 'text-slate-400'
                        }`}
                      >
                        {cap.number}
                      </span>
                      <span className="font-display text-base sm:text-lg font-bold tracking-tight">
                        {cap.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform duration-150 ${
                        isActive
                          ? 'text-[#14367D] dark:text-[#60A5FA] translate-x-0.5'
                          : 'text-slate-300 dark:text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            {/* Right Active Architectural Plate */}
            <div className="lg:col-span-7 bg-white dark:bg-[#050810] border border-slate-200 dark:border-slate-800">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCapability.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-slate-900 border-b border-slate-200 dark:border-slate-800">
                    <img
                      src={activeCapability.image}
                      alt={activeCapability.imageCaption}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/80 to-transparent pointer-events-none"
                    />
                    <p className="absolute bottom-3 left-4 right-4 text-xs text-slate-200">
                      {activeCapability.imageCaption}
                    </p>
                  </div>

                  <div className="p-6 sm:p-8 space-y-6">
                    <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
                      {activeCapability.summary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                      {activeCapability.deliverables.map((item) => (
                        <div
                          key={item}
                          className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-snug"
                        >
                          — {item}
                        </div>
                      ))}
                    </div>

                    <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono-tabular text-2xl sm:text-3xl font-semibold text-[#14367D] dark:text-[#60A5FA]">
                          {activeCapability.benchmarkValue}
                        </span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {activeCapability.benchmarkContext}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('contact')}
                        className="text-xs font-semibold text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Scope a Commission
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <div className="pt-14 border-t border-slate-200 dark:border-slate-800 space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                  Multidisciplinary Impact Proof
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance">
                  Combining geotechnical, structural, steel, civil, and safety teams for lasting outcomes.
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
                Documented field evidence showing how coordinated engineering disciplines extend asset life and protect workers and communities.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-slate-200 dark:border-slate-800 bg-white dark:bg-[#050810] divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-slate-800">
              {MULTIDISCIPLINARY_IMPACT.map((item) => (
                <div
                  key={item.number}
                  className="p-6 sm:p-7 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs font-mono-tabular text-[#14367D] dark:text-[#60A5FA]">
                      <span>{item.number}</span>
                      <span>{item.outcomeDomain}</span>
                    </div>
                    <h4 className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-slate-50 leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {item.proofMechanism}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <p className="text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400 leading-snug">
                      {item.disciplinesCombined.join(' · ')}
                    </p>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono-tabular text-2xl font-semibold text-[#14367D] dark:text-[#60A5FA]">
                        {item.measurableImpact}
                      </span>
                      <span className="text-xs text-slate-600 dark:text-slate-400 leading-snug">
                        {item.impactLabel}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Selected Commissions (Unboxed Architectural Editorial Grid) */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#050810] border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                Selected Client Commissions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance">
                Delivered for institutional commands, port logistics terminals, and civic authorities.
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBrochure}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-[#14367D] dark:hover:border-[#60A5FA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#14367D] dark:text-[#60A5FA]" aria-hidden="true" />
                <span>Portfolio Brochure (PDF)</span>
              </button>
              <a
                href={routeToHref('projects')}
                onClick={(e) => handleRouteAnchor(e, 'projects')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>All {PROJECTS.length} Commissions</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Lead Flagship Split Plate */}
          <article className="border-y border-slate-200 dark:border-slate-800 py-10">
            <button
              type="button"
              onClick={() => onSelectProject(leadProject)}
              className="group w-full text-left grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B8FD6]"
            >
              <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:min-h-[400px] overflow-hidden bg-slate-900">
                <img
                  src={leadProject.coverImage}
                  alt={leadProject.title}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                />
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between gap-8 py-2">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{leadProject.sector}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadProject.client}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-tabular">{leadProject.year}</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 group-hover:text-[#14367D] dark:group-hover:text-[#60A5FA] transition-colors text-balance">
                    {leadProject.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {leadProject.summary}
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                    {leadProject.metrics.slice(0, 2).map((m) => (
                      <div key={m.label}>
                        <div className="font-mono-tabular text-xl font-semibold text-slate-950 dark:text-white">
                          {m.value}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400">{m.label}</div>
                      </div>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                    <span>Inspect Commission & Gallery</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </button>
          </article>

          {/* Secondary 3-Column Sharp Architectural Plates */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {secondaryFeatured.map((project) => (
              <article key={project.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full h-full text-left flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B8FD6]"
                >
                  <div className="space-y-4">
                    <div className="aspect-[4/3] overflow-hidden bg-slate-900">
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{project.sector}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50 group-hover:text-[#14367D] dark:group-hover:text-[#60A5FA] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
                        {project.summary}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                    <span className="font-mono-tabular text-sm font-semibold text-slate-950 dark:text-white">
                      {project.metrics[0].value}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                      <span>Inspect</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Client Testimonials & Executive Endorsements Carousel */}
      <ExecutiveEndorsementsCarousel onSelectProject={onSelectProject} />

      {/* 6. Interactive Site-to-Handover Visual Transformation Showcase */}
      <TransformationShowcase />

      {/* 7. Deep Architectural Cobalt Accountability, Safety & QA Band */}
      <section className="py-24 lg:py-32 bg-[#091836] dark:bg-[#060E20] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-300">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Safety, Quality & Institutional Compliance</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Thorough QA/QC verification and zero-incident field discipline on every commission.
              </h2>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <p className="text-sm leading-relaxed text-slate-300">
                Institutional clients entrust Focal Point with high-consequence infrastructure because every pour, lift plan, and finishing trade is audited against documented engineering standards.
              </p>
              <p className="text-xs text-sky-200/90 leading-relaxed">
                Trusted by: {INSTITUTIONAL_CLIENTS.join(' · ')}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            {SAFETY_QUALITY_STANDARDS.map((pillar) => (
              <div
                key={pillar.number}
                className="py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono-tabular text-sky-300">
                    <span>{pillar.number}</span>
                    <span>{pillar.code}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/15 font-mono-tabular text-lg font-semibold text-white">
                  {pillar.metric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Technical Perspectives Editorial Journal + Ikeja HQ & Regional Map Entry */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#050810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {/* Technical Perspectives Editorial Rows */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                Technical Perspectives
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance">
                Technical briefs on structural engineering, steel portals, and EPC delivery.
              </h2>
              <a
                href={routeToHref('insights')}
                onClick={(e) => handleRouteAnchor(e, 'insights')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 cursor-pointer"
              >
                <span>All Technical Briefs</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="lg:col-span-8 border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
              {INSIGHTS.slice(0, 3).map((article) => (
                <article key={article.id}>
                  <button
                    type="button"
                    onClick={() => onSelectInsight(article)}
                    className="group w-full py-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B8FD6]"
                  >
                    <div className="flex items-start sm:items-center gap-5 max-w-2xl">
                      <div className="hidden sm:block w-28 aspect-[4/3] shrink-0 overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
                        <img
                          src={article.coverImage}
                          alt={article.imageCaption}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <span>{article.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTime}</span>
                        </div>
                        <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-950 dark:text-slate-50 group-hover:text-[#14367D] dark:group-hover:text-[#60A5FA] transition-colors">
                          {article.title}
                        </h3>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14367D] dark:text-[#60A5FA] whitespace-nowrap shrink-0">
                      <span>Read Brief</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </article>
              ))}
            </div>
          </div>

          {/* Lagos Headquarters & Interactive Regional Map Banner */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4">
              <div className="inline-block bg-white p-5 border border-slate-200 dark:border-slate-700 max-w-[260px]">
                <img
                  src={LOGO_ASSET_PATH}
                  alt="Focal Point Projects Limited corporate crest"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                Headquarters & Regional Delivery Network
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance">
                Direct technical accountability from our Ikeja headquarters across Lagos, Ogun, and Abuja.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Visit our Lagos corporate headquarters at {COMPANY_META.headquarters} ({COMPANY_META.rcNumber}) or inspect our regional corridor hubs via the interactive office map.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href={routeToHref('firm')}
                  onClick={(e) => handleRouteAnchor(e, 'firm')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-xs sm:text-sm font-semibold hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors cursor-pointer"
                >
                  <span>Firm &amp; Interactive Office Map</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={routeToHref('contact')}
                  onClick={(e) => handleRouteAnchor(e, 'contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-slate-950 dark:hover:border-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>Initiate a Tender Inquiry</span>
                </a>
                <a
                  href={routeToHref('careers')}
                  onClick={(e) => handleRouteAnchor(e, 'careers')}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Careers &amp; Internships</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

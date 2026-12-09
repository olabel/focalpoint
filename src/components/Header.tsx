import { MouseEvent, useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { routeToHref } from '../data/seoRoutes';
import { PageRoute } from '../data/siteData';
import { ThemeSwitch } from './ThemeSwitch';

interface HeaderProps {
  currentRoute: PageRoute | 'not-found';
  onNavigate: (route: PageRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'projects', label: 'Projects' },
  { route: 'capabilities', label: 'Capabilities' },
  { route: 'insights', label: 'Insights' },
  { route: 'firm', label: 'Firm' },
  { route: 'careers', label: 'Careers' },
];

export function Header({ currentRoute, onNavigate, isDark, onToggleTheme }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const isTransparentHero = currentRoute === 'home' && !scrolled && !mobileMenuOpen;

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        isTransparentHero
          ? 'bg-slate-950/25 backdrop-blur-sm border-b border-white/15 text-white'
          : 'bg-white/95 dark:bg-[#050810]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/90 text-slate-950 dark:text-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-18 flex items-center justify-between gap-8">
        {/* Zone 1: Architectural Brand Lockup */}
        <a
          href={routeToHref('home')}
          onClick={(e) => handleLinkClick(e, 'home')}
          className="inline-flex items-center gap-3 min-h-[44px] text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B8FD6]"
          aria-label="Focal Point Projects Limited Home"
        >
          <svg
            viewBox="0 0 36 36"
            className="w-7 h-7 shrink-0"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M18 3 A15 15 0 0 0 18 33"
              stroke={isTransparentHero ? '#FFFFFF' : isDark ? '#60A5FA' : '#14367D'}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <path
              d="M18 7.5 A10.5 10.5 0 0 0 18 28.5"
              stroke={isTransparentHero ? '#93C5FD' : isDark ? '#3B8FD6' : '#1E40AF'}
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle
              cx="18"
              cy="18"
              r="5.5"
              stroke={isTransparentHero ? '#60A5FA' : '#2D82C9'}
              strokeWidth="1.8"
            />
            <circle
              cx="18"
              cy="18"
              r="2.2"
              fill={isTransparentHero ? '#60A5FA' : '#2D82C9'}
            />
            <line
              x1="4"
              y1="18"
              x2="32"
              y2="18"
              stroke={isTransparentHero ? 'rgba(255,255,255,0.45)' : 'rgba(100,116,139,0.45)'}
              strokeWidth="1"
            />
          </svg>
          <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0">
            Focal Point
          </span>
        </a>

        {/* Zone 2: 5 Single-line Crawlable Navigation Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={routeToHref(item.route)}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3B8FD6] ${
                  isTransparentHero
                    ? active
                      ? 'text-white'
                      : 'text-slate-200 hover:text-white'
                    : active
                      ? 'text-[#14367D] dark:text-[#60A5FA]'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-1 h-[2px] transition-transform duration-200 origin-left ${
                    isTransparentHero ? 'bg-white' : 'bg-[#14367D] dark:bg-[#60A5FA]'
                  } ${active ? 'scale-x-100' : 'scale-x-0'}`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Architectural CTA + Mobile Drawer */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={routeToHref('contact')}
            onClick={(e) => handleLinkClick(e, 'contact')}
            className={`hidden md:inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold tracking-wide rounded-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3B8FD6] ${
              isTransparentHero
                ? 'bg-white text-slate-950 hover:bg-slate-100'
                : 'bg-[#14367D] text-white hover:bg-[#0F2A63] dark:bg-[#2D82C9] dark:hover:bg-[#3B8FD6]'
            }`}
          >
            Start a Project
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm transition-colors cursor-pointer ${
              isTransparentHero
                ? 'text-white hover:bg-white/10'
                : 'text-slate-900 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-[#050810] border-b border-slate-200 dark:border-slate-800 px-4 py-5 space-y-5">
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800/80">
            <a
              href={routeToHref('home')}
              onClick={(e) => handleLinkClick(e, 'home')}
              aria-current={currentRoute === 'home' ? 'page' : undefined}
              className={`flex items-center px-2 min-h-[48px] text-base font-medium transition-colors cursor-pointer ${
                currentRoute === 'home'
                  ? 'text-[#14367D] dark:text-[#60A5FA]'
                  : 'text-slate-700 dark:text-slate-200'
              }`}
            >
              Overview
            </a>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.route}
                href={routeToHref(item.route)}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={currentRoute === item.route ? 'page' : undefined}
                className={`flex items-center px-2 min-h-[48px] text-base font-medium transition-colors cursor-pointer ${
                  currentRoute === item.route
                    ? 'text-[#14367D] dark:text-[#60A5FA]'
                    : 'text-slate-700 dark:text-slate-200'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
            <ThemeSwitch isDark={isDark} onToggle={onToggleTheme} />
            <a
              href={routeToHref('contact')}
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="px-5 py-2.5 text-xs font-semibold rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              Start a Project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

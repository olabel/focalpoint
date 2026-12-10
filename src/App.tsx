import { useEffect, useState } from 'react';
import { APIProvider } from '@vis.gl/react-google-maps';
import { AnimatePresence, motion } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { InsightReaderModal } from './components/InsightReaderModal';
import { PortfolioBrochureModal } from './components/PortfolioBrochureModal';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { routeToHref } from './data/seoRoutes';
import { InsightArticle, PageRoute, ProjectItem } from './data/siteData';
import { useDocumentSeo } from './hooks/useDocumentSeo';
import { CapabilitiesPage } from './pages/CapabilitiesPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { EthicsPage } from './pages/EthicsPage';
import { FirmPage } from './pages/FirmPage';
import { HomePage } from './pages/HomePage';
import { InsightsPage } from './pages/InsightsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProjectsPage } from './pages/ProjectsPage';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'projects',
  'capabilities',
  'insights',
  'firm',
  'careers',
  'contact',
  'ethics',
  'privacy',
];

type AppViewRoute = PageRoute | 'not-found';

function parseLocationRoute(): AppViewRoute {
  if (typeof window === 'undefined') return 'home';

  const cleanPath = window.location.pathname.replace(/\/+$/, '').replace(/^\/+/, '').toLowerCase();
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();

  if (cleanPath && cleanPath !== 'index.html') {
    return (VALID_ROUTES as string[]).includes(cleanPath)
      ? (cleanPath as PageRoute)
      : 'not-found';
  }

  if (rawHash) {
    return (VALID_ROUTES as string[]).includes(rawHash)
      ? (rawHash as PageRoute)
      : 'not-found';
  }

  return 'home';
}

export default function App() {
  const [route, setRoute] = useState<AppViewRoute>(() => parseLocationRoute());
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedInsight, setSelectedInsight] = useState<InsightArticle | null>(null);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useDocumentSeo(route);

  // Normalize legacy #hash routes cleanly into crawlable History API URLs
  useEffect(() => {
    const rawHash = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
    if (rawHash && (VALID_ROUTES as string[]).includes(rawHash)) {
      const normalized = routeToHref(rawHash as PageRoute);
      window.history.replaceState(null, '', normalized);
      setRoute(rawHash as PageRoute);
    }
  }, []);

  useEffect(() => {
    const onLocationChange = () => {
      setRoute(parseLocationRoute());
    };
    window.addEventListener('popstate', onLocationChange);
    window.addEventListener('hashchange', onLocationChange);
    return () => {
      window.removeEventListener('popstate', onLocationChange);
      window.removeEventListener('hashchange', onLocationChange);
    };
  }, []);

  useEffect(() => {
    const handleQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('fp_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage restrictions
    }
  }, [isDark]);

  const handleNavigate = (nextRoute: PageRoute) => {
    setRoute(nextRoute);
    const targetPath = routeToHref(nextRoute);
    if (window.location.pathname !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => setIsDark((prev) => !prev);
  const openBrochure = () => setIsBrochureOpen(true);

  return (
    <ErrorBoundary>
      <APIProvider
        apiKey={MAPS_API_KEY}
        libraries={['places', 'marker']}
        language="en"
        region="NG"
      >
        <div
          className={`min-h-screen overflow-x-hidden flex flex-col bg-white dark:bg-[#050810] text-slate-950 dark:text-slate-100 theme-transition ${
            isBrochureOpen ? 'print:hidden' : ''
          }`}
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-sm focus:bg-[#14367D] focus:text-white focus:text-xs focus:font-semibold"
          >
            Skip to main content
          </a>

          {mapsQuotaExceeded && (
            <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
              <span>
                Google Maps Platform quota reached. If you are the app owner, visit{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 hover:text-amber-800"
                >
                  maps developer site
                </a>{' '}
                for instructions to update your account.
              </span>
            </div>
          )}

          <Header
            currentRoute={route}
            onNavigate={handleNavigate}
            isDark={isDark}
            onToggleTheme={toggleTheme}
          />

          <AnimatePresence mode="wait">
            <motion.main
              id="main-content"
              key={route}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1"
            >
              {route === 'home' && (
                <HomePage
                  isDark={isDark}
                  onToggleTheme={toggleTheme}
                  onNavigate={handleNavigate}
                  onSelectProject={setSelectedProject}
                  onSelectInsight={setSelectedInsight}
                  onOpenBrochure={openBrochure}
                />
              )}
              {route === 'projects' && (
                <ProjectsPage
                  onSelectProject={setSelectedProject}
                  onOpenBrochure={openBrochure}
                />
              )}
              {route === 'capabilities' && (
                <CapabilitiesPage
                  onNavigate={handleNavigate}
                  onOpenBrochure={openBrochure}
                />
              )}
              {route === 'insights' && <InsightsPage onSelectInsight={setSelectedInsight} />}
              {route === 'firm' && (
                <FirmPage
                  onNavigate={handleNavigate}
                  isDark={isDark}
                  onOpenBrochure={openBrochure}
                />
              )}
              {route === 'careers' && <CareersPage onNavigate={handleNavigate} />}
              {route === 'contact' && <ContactPage />}
              {route === 'ethics' && <EthicsPage onNavigate={handleNavigate} />}
              {route === 'privacy' && <PrivacyPage onNavigate={handleNavigate} />}
              {route === 'not-found' && <NotFoundPage onNavigate={handleNavigate} />}
            </motion.main>
          </AnimatePresence>

          <Footer
            onNavigate={handleNavigate}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onOpenBrochure={openBrochure}
          />

          <AnimatePresence>
            {selectedProject && (
              <ProjectDetailModal
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
                onInquire={handleNavigate}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {selectedInsight && (
              <InsightReaderModal
                article={selectedInsight}
                onClose={() => setSelectedInsight(null)}
              />
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence>
          {isBrochureOpen && (
            <PortfolioBrochureModal onClose={() => setIsBrochureOpen(false)} />
          )}
        </AnimatePresence>
      </APIProvider>
    </ErrorBoundary>
  );
}

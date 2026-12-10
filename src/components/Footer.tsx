import { MouseEvent } from 'react';
import { routeToHref } from '../data/seoRoutes';
import { COMPANY_META, LOGO_ASSET_PATH, PageRoute } from '../data/siteData';
import { ThemeSwitch } from './ThemeSwitch';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenBrochure: () => void;
}

function toInternationalTel(localPhone: string): string {
  const digits = localPhone.replace(/\D+/g, '');
  if (digits.startsWith('0') && digits.length >= 10) {
    return `+234${digits.slice(1)}`;
  }
  return `+${digits}`;
}

export function Footer({ onNavigate, isDark, onToggleTheme, onOpenBrochure }: FooterProps) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-[#F6F8FA] dark:bg-[#04070E] text-slate-600 dark:text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-slate-200 dark:border-slate-800">
          {/* Corporate Identity Column */}
          <div className="md:col-span-4 space-y-6">
            <div className="inline-block bg-white p-2.5 border border-slate-200 dark:border-slate-700 max-w-[210px]">
              <img
                src={LOGO_ASSET_PATH}
                alt="Focal Point Projects Limited official logo"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed max-w-sm text-slate-600 dark:text-slate-300">
              {COMPANY_META.positioningStatement}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {COMPANY_META.name}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">{COMPANY_META.rcNumber}</span>
            </div>
          </div>

          {/* Navigation Column: Practice */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Practice
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={routeToHref('projects')}
                  onClick={(e) => handleLinkClick(e, 'projects')}
                  className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href={routeToHref('capabilities')}
                  onClick={(e) => handleLinkClick(e, 'capabilities')}
                  className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
                >
                  Capabilities
                </a>
              </li>
              <li>
                <a
                  href={routeToHref('insights')}
                  onClick={(e) => handleLinkClick(e, 'insights')}
                  className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
                >
                  Technical Briefs
                </a>
              </li>
              <li>
                <a
                  href={routeToHref('firm')}
                  onClick={(e) => handleLinkClick(e, 'firm')}
                  className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
                >
                  Firm &amp; Map
                </a>
              </li>
              <li>
                <a
                  href={routeToHref('careers')}
                  onClick={(e) => handleLinkClick(e, 'careers')}
                  className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
                >
                  Careers &amp; Internships
                </a>
              </li>
              <li>
                <a
                  href={routeToHref('contact')}
                  onClick={(e) => handleLinkClick(e, 'contact')}
                  className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Governance & Legal Column */}
          <div className="md:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
              Governance
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={routeToHref('ethics')}
                  onClick={(e) => handleLinkClick(e, 'ethics')}
                  className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer text-left"
                >
                  Ethics &amp; Integrity
                </a>
              </li>
              <li>
                <a
                  href={routeToHref('privacy')}
                  onClick={(e) => handleLinkClick(e, 'privacy')}
                  className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer text-left"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenBrochure}
                  className="font-medium text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 transition-colors cursor-pointer text-left"
                >
                  Portfolio Brochure (PDF)
                </button>
              </li>
            </ul>
          </div>

          {/* Headquarters & Direct Channels */}
          <div className="md:col-span-4 space-y-6">
            <div className="space-y-2.5">
              <h2 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                Corporate Headquarters
              </h2>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {COMPANY_META.headquarters}
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-mono-tabular text-slate-800 dark:text-slate-200 pt-1">
                {COMPANY_META.phones.map((phone, idx) => (
                  <span key={phone} className="inline-flex items-center gap-3">
                    <a
                      href={`tel:${toInternationalTel(phone)}`}
                      className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors"
                    >
                      {phone}
                    </a>
                    {idx < COMPANY_META.phones.length - 1 && (
                      <span aria-hidden="true" className="text-slate-400">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                <a
                  href={`mailto:${COMPANY_META.email}`}
                  className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors"
                >
                  {COMPANY_META.email}
                </a>
              </p>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Display Appearance
              </p>
              <ThemeSwitch isDark={isDark} onToggle={onToggleTheme} />
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>
              © {new Date().getFullYear()} {COMPANY_META.name}. All rights reserved.
            </span>
            <span aria-hidden="true">·</span>
            <a
              href={routeToHref('ethics')}
              onClick={(e) => handleLinkClick(e, 'ethics')}
              className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
            >
              Ethics &amp; Integrity
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={routeToHref('privacy')}
              onClick={(e) => handleLinkClick(e, 'privacy')}
              className="hover:text-[#14367D] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
            >
              Privacy Policy
            </a>
          </div>
          <p className="italic text-slate-500 dark:text-slate-400">
            ...{COMPANY_META.tagline.toLowerCase()}
          </p>
        </div>
      </div>
    </footer>
  );
}

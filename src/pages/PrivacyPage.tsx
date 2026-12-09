import { ArrowRight, Lock } from 'lucide-react';
import {
  COMPANY_META,
  PageRoute,
  PRIVACY_SECTIONS,
} from '../data/siteData';

interface PrivacyPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div className="pt-28 bg-white dark:bg-[#050810]">
      {/* Page Header */}
      <section className="pb-16 border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Privacy Notice · {COMPANY_META.rcNumber}</span>
            </div>
            <h1
              className="font-display font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
            >
              Privacy Policy &amp; Data Protection
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              This policy explains how {COMPANY_META.name} collects, protects, and manages personal and corporate tender information in line with the Nigeria Data Protection Act (NDPA).
            </p>
            <p className="text-xs font-mono-tabular text-slate-500 dark:text-slate-400 pt-1">
              Effective Date: December 2026 · Controller Address: {COMPANY_META.headquarters}
            </p>
          </div>
        </div>
      </section>

      {/* Numbered Policy Sections */}
      <section className="py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {PRIVACY_SECTIONS.map((section) => (
              <section
                key={section.number}
                className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-4 space-y-2">
                  <span className="font-mono-tabular text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                    {section.number}
                  </span>
                  <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                    {section.title}
                  </h2>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  {section.paragraphs.map((text) => (
                    <p
                      key={text}
                      className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300"
                    >
                      {text}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Data Inquiries Strip */}
      <section className="py-16 bg-[#F6F8FA] dark:bg-[#080D18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-slate-50">
              Questions regarding data governance or corporate ethics?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Write directly to {COMPANY_META.email} or consult our Ethics &amp; Integrity charter.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('ethics')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-slate-950 dark:hover:border-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span>Ethics &amp; Integrity</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span>Contact Advisory Desk</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

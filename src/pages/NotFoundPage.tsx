import { ArrowRight } from 'lucide-react';
import { PageRoute } from '../data/siteData';

interface NotFoundPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function NotFoundPage({ onNavigate }: NotFoundPageProps) {
  return (
    <section className="pt-36 pb-28 bg-white dark:bg-[#050810]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-4">
          <p className="font-mono-tabular text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
            HTTP 404 · Route Not Found
          </p>
          <h1
            className="font-display font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            style={{ fontSize: 'clamp(2.25rem, 4vw, 3.25rem)', lineHeight: 1.08 }}
          >
            The requested engineering brief or page could not be located.
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
            The address may have moved or been mistyped. Navigate directly to our active portfolio, engineering capabilities, technical insights, or tender contact desk below.
          </p>
        </div>

        <div className="pt-4 flex flex-wrap items-center gap-4 border-t border-slate-200 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-sm font-semibold hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors cursor-pointer"
          >
            <span>Return to Overview</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="px-5 py-3 rounded-sm border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-slate-950 dark:hover:border-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Explore Projects
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-5 py-3 rounded-sm border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-slate-950 dark:hover:border-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Tender Inquiries
          </button>
        </div>
      </div>
    </section>
  );
}

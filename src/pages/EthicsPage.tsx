import { ArrowRight, Scale, ShieldCheck } from 'lucide-react';
import {
  COMPANY_META,
  ETHICS_COMMITMENTS,
  PageRoute,
} from '../data/siteData';

interface EthicsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export function EthicsPage({ onNavigate }: EthicsPageProps) {
  return (
    <div className="pt-28 bg-white dark:bg-[#050810]">
      {/* Header Split */}
      <section className="pb-20 border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                <Scale className="w-4 h-4" aria-hidden="true" />
                <span>Corporate Governance · {COMPANY_META.rcNumber}</span>
              </div>
              <h1
                className="font-display font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Ethics, Integrity &amp; Engineering Accountability
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {COMPANY_META.name} maintains transparent commercial conduct, uncompromised material testing honesty, and safe, fair workplaces across every Nigerian commission.
              </p>
            </div>

            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-slate-800 pt-6 lg:pt-0 lg:pl-8 space-y-2">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Governance Mandate
              </p>
              <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                Public safety and institutional trust rest directly on honest calculations, verifiable test logs, and clean procurement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Ethical Pillars */}
      <section className="py-20 lg:py-24 border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {ETHICS_COMMITMENTS.map((item) => (
              <article
                key={item.number}
                className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
              >
                <div className="lg:col-span-4 space-y-2">
                  <div className="flex items-center gap-3 font-mono-tabular text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                    <span>{item.number}</span>
                    <span>{item.code}</span>
                  </div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                    {item.title}
                  </h2>
                </div>

                <div className="lg:col-span-8 space-y-5">
                  <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.summary}
                  </p>
                  <ul className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
                    {item.standards.map((rule) => (
                      <li
                        key={rule}
                        className="text-sm leading-relaxed text-slate-600 dark:text-slate-400"
                      >
                        — {rule}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Architectural Cobalt Speak-Up & Whistleblowing Channel */}
      <section className="py-20 lg:py-24 bg-[#091836] dark:bg-[#060E20] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-300">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Confidential Reporting &amp; Compliance Review</span>
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white text-balance">
              Direct reporting without retaliation for staff, partners, and clients.
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300 max-w-2xl">
              Anyone observing potential tender irregularities, material substitution, unsafe crane or excavation practices, or breaches of our Code of Conduct may notify corporate leadership directly. Every good-faith disclosure is investigated confidentially with zero tolerance for retaliation.
            </p>
          </div>

          <div className="lg:col-span-5 border border-white/15 bg-white/[0.04] p-7 space-y-5">
            <div className="space-y-1">
              <p className="text-xs text-sky-300 font-medium">Ethics &amp; Compliance Desk</p>
              <a
                href={`mailto:${COMPANY_META.ethicsEmail}`}
                className="text-base font-semibold text-white hover:text-sky-300 transition-colors"
              >
                {COMPANY_META.ethicsEmail}
              </a>
            </div>
            <div className="space-y-1 pt-4 border-t border-white/15">
              <p className="text-xs text-sky-300 font-medium">Corporate Headquarters</p>
              <p className="text-sm text-slate-200">{COMPANY_META.headquarters}</p>
            </div>
            <div className="space-y-1 pt-4 border-t border-white/15">
              <p className="text-xs text-sky-300 font-medium">Direct Telephone</p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-mono-tabular text-slate-200">
                {COMPANY_META.phones.map((phone, idx) => (
                  <span key={phone} className="inline-flex items-center gap-3">
                    <a
                      href={`tel:+234${phone.replace(/\D+/g, '').replace(/^0/, '')}`}
                      className="hover:text-sky-300 transition-colors"
                    >
                      {phone}
                    </a>
                    {idx < COMPANY_META.phones.length - 1 && (
                      <span aria-hidden="true" className="text-white/40">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Policy Cross-Navigation Strip */}
      <section className="py-16 bg-[#F6F8FA] dark:bg-[#080D18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl font-bold text-slate-950 dark:text-slate-50">
              Review our data handling &amp; privacy governance
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Inspect how tender correspondence and site visitor data are safeguarded under NDPA rules.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('privacy')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-slate-950 dark:hover:border-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span>Privacy Policy</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <span>Contact Headquarters</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

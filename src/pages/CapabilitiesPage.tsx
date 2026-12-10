import { useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Download, ShieldCheck } from 'lucide-react';
import {
  CAPABILITIES,
  COMPANY_META,
  ENGINEERING_FAQS,
  MULTIDISCIPLINARY_IMPACT,
  PageRoute,
  SAFETY_QUALITY_STANDARDS,
} from '../data/siteData';

interface CapabilitiesPageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenBrochure: () => void;
}

export function CapabilitiesPage({ onNavigate, onOpenBrochure }: CapabilitiesPageProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(ENGINEERING_FAQS[0].id);

  return (
    <div className="pt-28 bg-white dark:bg-[#050810]">
      {/* Page Editorial Header & Disciplines Index */}
      <section className="pb-24 border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
              EPC Delivery · Design-Build &amp; Engineering Standards
            </p>
            <h1
              className="font-display font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
            >
              Integrated engineering disciplines governed by strict QA/QC and ISO 45001 codes.
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
              {COMPANY_META.positioningStatement} As a single-source turnkey contractor, our practice coordinates value engineering, constructability analysis, deep foundations, structural steel erection, civil earthworks, and MEP commissioning.
            </p>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {CAPABILITIES.map((cap) => (
              <section
                key={cap.id}
                className="py-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
              >
                {/* Left Column: Discipline Summary & Benchmark */}
                <div className="lg:col-span-4 space-y-5">
                  <div className="space-y-3">
                    <span className="font-mono-tabular text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                      {cap.number}
                    </span>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                      {cap.title}
                    </h2>
                    <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
                      {cap.summary}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="font-mono-tabular text-3xl font-semibold text-[#14367D] dark:text-[#60A5FA]">
                      {cap.benchmarkValue}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                      {cap.benchmarkContext}
                    </p>
                  </div>
                </div>

                {/* Middle Column: Core Deliverables */}
                <div className="lg:col-span-4 space-y-3 lg:pt-6">
                  <h3 className="text-xs font-semibold text-slate-950 dark:text-slate-100">
                    Core Deliverables
                  </h3>
                  <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                    {cap.deliverables.map((item) => (
                      <li key={item} className="leading-snug">
                        — {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Column: Verified Field Plate */}
                <div className="lg:col-span-4 space-y-2.5">
                  <div className="aspect-[4/3] overflow-hidden bg-slate-900">
                    <img
                      src={cap.image}
                      alt={cap.imageCaption}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-snug">
                    {cap.imageCaption}
                  </p>
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      {/* Multidisciplinary Impact Proof */}
      <section className="py-20 lg:py-24 bg-[#F6F8FA] dark:bg-[#080D18] border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
              Multidisciplinary Proof of Impact
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance">
              How integrating engineering trades creates durable public and commercial value.
            </h2>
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
                  <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-950 dark:text-slate-50 leading-snug">
                    {item.title}
                  </h3>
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
      </section>

      {/* Deep Architectural Cobalt Safety & QA Framework */}
      <section className="py-24 lg:py-28 bg-[#091836] dark:bg-[#060E20] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="max-w-2xl space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-300">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Quality & HSE Protocols</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Non-negotiable site governance and engineering verification.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-y border-white/15 divide-y lg:divide-y-0 lg:divide-x divide-white/15">
            {SAFETY_QUALITY_STANDARDS.map((pillar) => (
              <div
                key={pillar.number}
                className="py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono-tabular text-xs text-sky-300">
                    <span>{pillar.number}</span>
                    <span>{pillar.code}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">{pillar.title}</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
                    {pillar.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/15 font-mono-tabular text-base font-semibold text-white">
                  {pillar.metric}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering & EPC Procurement FAQ (Aligned with AI Search & FAQPage Schema) */}
      <section
        aria-labelledby="capabilities-faq-heading"
        className="py-20 lg:py-24 bg-white dark:bg-[#050810] border-b border-slate-200 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
              Technical &amp; Procurement FAQ
            </p>
            <h2
              id="capabilities-faq-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              Key questions on Design-Build, EPC contracting, and structural QA.
            </h2>
          </div>

          <div className="lg:col-span-8 border-t border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800">
            {ENGINEERING_FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 min-h-[56px] text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-slate-950 dark:text-slate-100">
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-[#14367D] dark:text-[#60A5FA] shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="pb-6 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300 max-w-2xl">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Technical Consultation Footer Band */}
      <section className="py-20 bg-[#F6F8FA] dark:bg-[#080D18]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl font-bold text-slate-950 dark:text-slate-50">
              Planning a feasibility study, piling spread, or EPC tender?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Consult directly with our senior engineering directors to review constructability specifications and delivery schedules.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenBrochure}
              className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 rounded-sm border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-slate-950 dark:hover:border-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#14367D] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>Portfolio Brochure (PDF)</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors cursor-pointer"
            >
              <span>Request Technical Consultation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

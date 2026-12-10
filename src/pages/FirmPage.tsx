import { ArrowRight, Download, ShieldCheck } from 'lucide-react';
import {
  COMPANY_META,
  FIELD_DELIVERY_ARCHIVE,
  FIRM_METRICS,
  INSTITUTIONAL_CLIENTS,
  LOGO_ASSET_PATH,
  PageRoute,
  SAFETY_QUALITY_STANDARDS,
} from '../data/siteData';
import { OfficeLocationMap } from '../components/OfficeLocationMap';
import { ComplianceMetricsDashboard } from '../components/ComplianceMetricsDashboard';

interface FirmPageProps {
  onNavigate: (route: PageRoute) => void;
  isDark: boolean;
  onOpenBrochure: () => void;
}

const PRINCIPLES = [
  {
    number: '01.',
    title: 'Precision Before Mobilization',
    description:
      'Rigorous geotechnical boreholes, optical level elevation control, and structural rebar detailing eliminate field surprises before site clearing begins.',
  },
  {
    number: '02.',
    title: 'Lifecycle Durability & Cost Discipline',
    description:
      'We engineer rigid concrete pavements, galvanized steel canopies, and multi-storey building cores for decades of service, not short-term compromises.',
  },
  {
    number: '03.',
    title: 'Zero-Incident Site Governance',
    description:
      'Every active project spread enforces mandatory PPE perimeters, certified crane lift plans, and transparent walkthroughs with client representatives.',
  },
];

export function FirmPage({ onNavigate, isDark, onOpenBrochure }: FirmPageProps) {
  return (
    <div className="pt-28 bg-white dark:bg-[#050810]">
      {/* Top Practice Identity Split */}
      <section className="pb-20 border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                About Focal Point Projects Limited · {COMPANY_META.rcNumber}
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                {COMPANY_META.positioningStatement}
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                Headquartered at {COMPANY_META.headquarters}, Focal Point Projects Limited is a multidisciplinary engineering, civil construction, and project management practice serving military command directorates, port logistics terminals, and public institutions across Nigeria.
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="p-8 bg-white border border-slate-200 dark:border-slate-700 space-y-4">
                <div className="overflow-hidden">
                  <img
                    src={LOGO_ASSET_PATH}
                    alt="Focal Point Projects Limited corporate crest"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                  <span>Corporate Registration</span>
                  <span className="font-mono-tabular font-semibold text-slate-900">
                    {COMPANY_META.rcNumber}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Hairline Practice Metrics Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
            {FIRM_METRICS.map((item) => (
              <div key={item.label} className="py-8 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-1.5">
                <div className="font-mono-tabular text-3xl sm:text-4xl font-semibold text-[#14367D] dark:text-[#60A5FA]">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Office Location Map & Regional Reach */}
      <section className="py-24 lg:py-28 bg-[#F6F8FA] dark:bg-[#080D18] border-b border-slate-200 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2.5">
              <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                Headquarters & Regional Reach
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                Lagos headquarters and active regional delivery corridors.
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Select any operational hub below to inspect its exact Google Maps location and corridor scope across Lagos, Ogun, and the Federal Capital Territory.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Connect with Our Ikeja Office</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <OfficeLocationMap isDark={isDark} />
        </div>
      </section>

      {/* Interactive Sustainability & Safety Compliance Metrics Dashboard */}
      <ComplianceMetricsDashboard />

      {/* Deep Cobalt Safety, Quality & Institutional Accountability */}
      <section className="py-24 lg:py-28 bg-[#091836] dark:bg-[#060E20] text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-sky-300">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Safety & Quality Standards</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Institutional delivery backed by verifiable engineering standards.
              </h2>
            </div>
            <p className="text-xs text-sky-200/90 max-w-md leading-relaxed">
              Trusted by: {INSTITUTIONAL_CLIENTS.join(' · ')}
            </p>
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

      {/* Operating Principles & Field Supervision Teams */}
      <section className="py-24 lg:py-28 bg-white dark:bg-[#050810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <div className="space-y-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
              Operating Principles
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 border-y border-slate-200 dark:border-slate-800 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.number}
                  className="py-8 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3"
                >
                  <div className="font-mono-tabular text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                    {item.number}
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-slate-50">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50">
                Our Teams in the Field
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('careers')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#14367D] dark:text-[#60A5FA] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Open Vacancies &amp; Safety Culture</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {FIELD_DELIVERY_ARCHIVE.map((item) => (
                <figure key={item.src} className="space-y-3">
                  <div className="aspect-[4/3] overflow-hidden bg-slate-900">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <figcaption className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
                    <div className="font-display text-sm font-bold text-slate-950 dark:text-slate-50">
                      {item.title}
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="pt-12 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA]">
                Corporate Charters &amp; Compliance
              </p>
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-slate-50">
                Inspect our Ethics &amp; Integrity Code and Data Privacy Policy
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenBrochure}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Portfolio Brochure (PDF)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('ethics')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-slate-950 dark:hover:border-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Ethics &amp; Integrity</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('privacy')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 hover:border-slate-950 dark:hover:border-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Privacy Policy</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

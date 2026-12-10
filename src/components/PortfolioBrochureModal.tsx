import { useEffect, useState } from 'react';
import { Check, Download, Printer, ShieldCheck, X } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CAPABILITIES,
  COMPANY_META,
  FIRM_METRICS,
  LOGO_ASSET_PATH,
  PROJECTS,
  SAFETY_QUALITY_STANDARDS,
} from '../data/siteData';
import { triggerBrochurePdfDownload } from '../utils/brochurePdfGenerator';

interface PortfolioBrochureModalProps {
  onClose: () => void;
}

export function PortfolioBrochureModal({ onClose }: PortfolioBrochureModalProps) {
  const [scope, setScope] = useState<'all' | 'featured'>('all');
  const [downloadedNotice, setDownloadedNotice] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const featuredList = PROJECTS.filter((p) => p.featured);
  const displayedProjects = scope === 'featured' ? featuredList : PROJECTS;

  const handleDownloadPdf = () => {
    triggerBrochurePdfDownload(scope);
    setDownloadedNotice(true);
    window.setTimeout(() => setDownloadedNotice(false), 3000);
  };

  const handlePrintIllustrated = () => {
    window.print();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-xs print:hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="brochure-modal-title"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white dark:bg-[#050810] border border-slate-200 dark:border-slate-800 shadow-2xl"
        >
          {/* Sticky Action Toolbar */}
          <div className="sticky top-0 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-6 py-4 bg-white/95 dark:bg-[#050810]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <h2
                id="brochure-modal-title"
                className="font-display text-sm sm:text-base font-bold text-slate-950 dark:text-slate-50"
              >
                Corporate Portfolio Brochure
              </h2>
              <span className="font-mono-tabular text-xs text-slate-500 dark:text-slate-400">
                · {displayedProjects.length} Case Studies
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div
                role="group"
                aria-label="Select brochure length"
                className="inline-flex items-center p-0.5 bg-[#F6F8FA] dark:bg-[#080D18] border border-slate-200 dark:border-slate-800 rounded-sm"
              >
                <button
                  type="button"
                  onClick={() => setScope('all')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm whitespace-nowrap cursor-pointer transition-colors ${
                    scope === 'all'
                      ? 'bg-white dark:bg-[#0D1526] text-slate-950 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  All {PROJECTS.length} Projects
                </button>
                <button
                  type="button"
                  onClick={() => setScope('featured')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm whitespace-nowrap cursor-pointer transition-colors ${
                    scope === 'featured'
                      ? 'bg-white dark:bg-[#0D1526] text-slate-950 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Flagship {featuredList.length}
                </button>
              </div>

              <button
                type="button"
                onClick={handlePrintIllustrated}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-slate-950 dark:hover:border-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Print Edition</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white text-xs font-semibold hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {downloadedNotice ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>PDF Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Download PDF</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close brochure preview"
                className="inline-flex items-center justify-center w-9 h-9 rounded-sm text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Crisp Visual Preview Inside Modal */}
          <div className="p-6 sm:p-10 space-y-10 text-slate-900 dark:text-slate-100">
            {/* Brochure Cover Sheet Block */}
            <div className="p-6 sm:p-8 bg-[#091836] text-white space-y-6 border border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-5">
                <div className="space-y-1">
                  <p className="font-mono-tabular text-[11px] text-sky-300">
                    CORPORATE CAPABILITY &amp; PORTFOLIO SUMMARY · {COMPANY_META.rcNumber}
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                    {COMPANY_META.name}
                  </h3>
                </div>
                <div className="bg-white p-2 max-w-[140px] shrink-0">
                  <img
                    src={LOGO_ASSET_PATH}
                    alt="Focal Point Projects corporate mark"
                    referrerPolicy="no-referrer"
                    className="w-full h-auto object-contain"
                  />
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                {COMPANY_META.positioningStatement}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-white/15">
                {FIRM_METRICS.map((m) => (
                  <div key={m.label}>
                    <div className="font-mono-tabular text-lg font-semibold text-white">
                      {m.value}
                    </div>
                    <div className="text-[11px] text-slate-300">{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* 01. Multidisciplinary Practice Matrix */}
            <div className="space-y-4">
              <p className="font-mono-tabular text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                01. MULTIDISCIPLINARY CAPABILITIES &amp; SAFETY QA
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-200 dark:border-slate-800 pt-4">
                {CAPABILITIES.map((cap) => (
                  <div
                    key={cap.id}
                    className="p-4 border border-slate-200 dark:border-slate-800 bg-[#F6F8FA] dark:bg-[#080D18] space-y-2"
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display text-sm font-bold text-slate-950 dark:text-slate-50">
                        {cap.number} {cap.title}
                      </h4>
                      <span className="font-mono-tabular text-xs font-semibold text-[#14367D] dark:text-[#60A5FA] shrink-0">
                        {cap.benchmarkValue}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {cap.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 02. Project Case Study Summary */}
            <div className="space-y-4">
              <p className="font-mono-tabular text-xs font-semibold text-[#14367D] dark:text-[#60A5FA]">
                02. EXECUTED PROJECT CASE STUDIES ({displayedProjects.length})
              </p>
              <div className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800">
                {displayedProjects.map((project, idx) => (
                  <article
                    key={project.id}
                    className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-start"
                  >
                    <div className="sm:col-span-4 aspect-[4/3] overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-8 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono-tabular text-slate-500 dark:text-slate-400">
                        <span className="font-semibold text-[#14367D] dark:text-[#60A5FA]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.sector}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.status}</span>
                      </div>
                      <h4 className="font-display text-lg font-bold text-slate-950 dark:text-slate-50">
                        {project.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.summary}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-600 dark:text-slate-400">
                        <div>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            Challenge:{' '}
                          </span>
                          {project.challenge}
                        </div>
                        <div>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            Solution:{' '}
                          </span>
                          {project.solution}
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
                        {project.metrics.map((m) => (
                          <span key={m.label}>
                            <strong className="font-mono-tabular text-[#14367D] dark:text-[#60A5FA]">
                              {m.value}
                            </strong>{' '}
                            <span className="text-slate-500 dark:text-slate-400">{m.label}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Brochure Contact Sign-off */}
            <div className="p-5 bg-[#F6F8FA] dark:bg-[#080D18] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
              <div className="space-y-1">
                <p className="font-semibold text-slate-950 dark:text-white">
                  {COMPANY_META.headquarters}
                </p>
                <p className="text-slate-600 dark:text-slate-300 font-mono-tabular">
                  {COMPANY_META.email} · +234 806 117 5661 · +234 807 097 5290
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-[#14367D] dark:text-[#60A5FA] font-medium">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>ISO 45001 · COREN Supervised</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Print-Only Publication Layout Rendered Only When Printing */}
      <div
        id="brochure-print-root"
        className="hidden print:block bg-white text-slate-950 font-sans"
      >
        <div className="border-b-2 border-[#14367D] pb-4 mb-6 flex items-start justify-between gap-6">
          <div className="space-y-1.5">
            <p className="text-[10px] font-mono-tabular font-semibold text-[#14367D]">
              CORPORATE PORTFOLIO &amp; CASE STUDY SUMMARY · {COMPANY_META.rcNumber}
            </p>
            <h1 className="font-display text-2xl font-bold text-slate-950">
              {COMPANY_META.name}
            </h1>
            <p className="text-xs text-slate-700 max-w-xl">
              {COMPANY_META.positioningStatement}
            </p>
          </div>
          <img
            src={LOGO_ASSET_PATH}
            alt="Focal Point Projects logo"
            className="w-32 h-auto object-contain"
          />
        </div>

        <div className="grid grid-cols-4 gap-3 border border-slate-300 bg-slate-50 p-3 mb-6">
          {FIRM_METRICS.map((m) => (
            <div key={m.label}>
              <div className="font-mono-tabular text-sm font-bold text-[#14367D]">{m.value}</div>
              <div className="text-[10px] text-slate-600">{m.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-6">
          <h2 className="text-xs font-mono-tabular font-bold text-[#14367D] border-b border-slate-300 pb-1 mb-3">
            01. DISCIPLINES &amp; SAFETY QA STANDARDS
          </h2>
          <div className="grid grid-cols-2 gap-3 mb-3">
            {CAPABILITIES.map((cap) => (
              <div key={cap.id} className="border border-slate-200 p-2.5">
                <div className="text-xs font-bold text-slate-950">
                  {cap.number} {cap.title}
                </div>
                <p className="text-[10px] text-slate-700 mt-1">{cap.summary}</p>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {SAFETY_QUALITY_STANDARDS.map((s) => (
              <div key={s.number} className="border border-slate-200 p-2">
                <div className="text-[9px] font-mono-tabular text-[#14367D]">{s.code}</div>
                <div className="text-[11px] font-bold">{s.metric}</div>
                <div className="text-[9px] text-slate-600">{s.title}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xs font-mono-tabular font-bold text-[#14367D] border-b border-slate-300 pb-1 mb-3">
            02. PROJECT CASE STUDIES ({displayedProjects.length})
          </h2>
          <div className="space-y-4">
            {displayedProjects.map((project, idx) => (
              <div
                key={project.id}
                className="break-inside-avoid border border-slate-200 p-3 grid grid-cols-12 gap-3"
              >
                <div className="col-span-4 aspect-[4/3] overflow-hidden bg-slate-100">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="col-span-8 space-y-1">
                  <div className="text-[10px] font-mono-tabular text-[#14367D]">
                    {String(idx + 1).padStart(2, '0')} · {project.sector} · {project.location} ·{' '}
                    {project.status} ({project.year})
                  </div>
                  <h3 className="text-sm font-bold text-slate-950">{project.title}</h3>
                  <p className="text-[10.5px] text-slate-700 leading-snug">{project.summary}</p>
                  <p className="text-[10px] text-slate-600">
                    <strong>Challenge:</strong> {project.challenge}
                  </p>
                  <p className="text-[10px] text-slate-600">
                    <strong>Solution:</strong> {project.solution}
                  </p>
                  <div className="pt-1 flex flex-wrap gap-3 text-[10px] font-mono-tabular text-[#14367D]">
                    {project.metrics.map((m) => (
                      <span key={m.label}>
                        {m.value} ({m.label})
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 pt-3 border-t border-slate-300 text-[10px] text-slate-600 flex justify-between">
          <span>
            {COMPANY_META.name} ({COMPANY_META.rcNumber}) · {COMPANY_META.headquarters}
          </span>
          <span>
            {COMPANY_META.email} · +234 806 117 5661
          </span>
        </div>
      </div>
    </>
  );
}

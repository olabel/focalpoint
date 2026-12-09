import { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import { InsightArticle } from '../data/siteData';
import { buildTopicInquiryMailto } from '../utils/inquiryMailer';

interface InsightReaderModalProps {
  article: InsightArticle;
  onClose: () => void;
}

export function InsightReaderModal({ article, onClose }: InsightReaderModalProps) {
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

  const splitIndex = Math.ceil(article.body.length / 2);
  const firstHalf = article.body.slice(0, splitIndex);
  const secondHalf = article.body.slice(splitIndex);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="insight-modal-title"
      onClick={onClose}
    >
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-[#050810] border border-slate-200 dark:border-slate-800 shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#050810]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 truncate">
            <span>{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.date}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close article reader"
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          <div className="space-y-3">
            <h2
              id="insight-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50 text-balance"
            >
              {article.title}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {article.author} · {article.authorRole}
            </p>
          </div>

          <figure className="space-y-2">
            <div className="aspect-[16/9] overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
              <img
                src={article.coverImage}
                alt={article.imageCaption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <figcaption className="text-xs text-slate-500 dark:text-slate-400">
              {article.imageCaption}
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 py-5 border-y border-slate-200 dark:border-slate-800">
            {article.specs.map((spec) => (
              <div key={spec.label} className="space-y-1">
                <div className="font-mono-tabular text-xl font-semibold text-[#14367D] dark:text-[#60A5FA]">
                  {spec.value}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{spec.label}</div>
              </div>
            ))}
          </div>

          <div className="p-5 bg-[#F6F8FA] dark:bg-[#080D18] border border-slate-200 dark:border-slate-800">
            <p className="text-xs font-medium text-[#14367D] dark:text-[#60A5FA] mb-1">
              Key Technical Finding
            </p>
            <p className="text-sm leading-relaxed text-slate-800 dark:text-slate-200">
              {article.keyTakeaway}
            </p>
          </div>

          <div className="space-y-4">
            {firstHalf.map((paragraph, idx) => (
              <p
                key={`p1-${idx}`}
                className="text-base leading-relaxed text-slate-700 dark:text-slate-300"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {article.detailImage && (
            <figure className="space-y-2 py-2">
              <div className="aspect-[16/9] overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
                <img
                  src={article.detailImage}
                  alt={article.detailCaption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="text-xs text-slate-500 dark:text-slate-400">
                {article.detailCaption}
              </figcaption>
            </figure>
          )}

          {secondHalf.length > 0 && (
            <div className="space-y-4">
              {secondHalf.map((paragraph, idx) => (
                <p
                  key={`p2-${idx}`}
                  className="text-base leading-relaxed text-slate-700 dark:text-slate-300"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}

          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              Back to Insights
            </button>
            <a
              href={buildTopicInquiryMailto(article.title)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors"
            >
              <span>Discuss With Engineering Practice</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

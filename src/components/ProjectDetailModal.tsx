import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import { PageRoute, ProjectItem } from '../data/siteData';

interface ProjectDetailModalProps {
  project: ProjectItem;
  onClose: () => void;
  onInquire: (route: PageRoute) => void;
}

export function ProjectDetailModal({ project, onClose, onInquire }: ProjectDetailModalProps) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);

  useEffect(() => {
    setActivePhotoIdx(0);
  }, [project.id]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setActivePhotoIdx((prev) => (prev + 1) % project.gallery.length);
      }
      if (e.key === 'ArrowLeft') {
        setActivePhotoIdx((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [onClose, project.gallery.length]);

  const currentPhoto = project.gallery[activePhotoIdx] || {
    src: project.coverImage,
    caption: project.title,
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 10 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white dark:bg-[#050810] border border-slate-200 dark:border-slate-800 shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-[#050810]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 truncate">
            <span>{project.sector}</span>
            <span aria-hidden="true">·</span>
            <span>{project.location}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-9 h-9 rounded-sm text-slate-500 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          {/* Interactive Multi-Photo Gallery */}
          <div className="space-y-3">
            <div className="relative h-64 sm:h-96 overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.caption}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/85 to-transparent pointer-events-none"
              />
              <div className="absolute inset-x-4 bottom-3 flex items-center justify-between gap-4 text-white">
                <p className="text-xs sm:text-sm font-medium leading-snug">
                  {currentPhoto.caption}
                </p>
                <span className="font-mono-tabular text-xs text-slate-200 shrink-0">
                  {activePhotoIdx + 1} / {project.gallery.length}
                </span>
              </div>

              {project.gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIdx(
                        (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
                      )
                    }
                    aria-label="Previous project photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-sm bg-slate-950/75 text-white hover:bg-slate-950/90 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActivePhotoIdx((prev) => (prev + 1) % project.gallery.length)
                    }
                    aria-label="Next project photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-9 h-9 rounded-sm bg-slate-950/75 text-white hover:bg-slate-950/90 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {project.gallery.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {project.gallery.map((photo, idx) => {
                  const isActive = idx === activePhotoIdx;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      aria-label={`View photo ${idx + 1}: ${photo.caption}`}
                      className={`relative w-20 h-14 overflow-hidden shrink-0 border transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#14367D] dark:border-[#60A5FA] ring-2 ring-[#14367D]/30 dark:ring-[#60A5FA]/30'
                          : 'border-slate-200 dark:border-slate-800 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h2
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-slate-50"
            >
              {project.title}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Client: {project.client} · Status: {project.status}
            </p>
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300 pt-2">
              {project.summary}
            </p>
          </div>

          {/* Quantitative Impact Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-6 border-y border-slate-200 dark:border-slate-800">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <div className="font-mono-tabular text-2xl font-semibold text-[#14367D] dark:text-[#60A5FA]">
                  {metric.value}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-slate-100">
                Engineering Challenge
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.challenge}
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-slate-950 dark:text-slate-100">
                Delivered Solution
              </h3>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors cursor-pointer"
            >
              Back to Portfolio
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire('contact');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-sm bg-[#14367D] dark:bg-[#2D82C9] text-white hover:bg-[#0F2A63] dark:hover:bg-[#3B8FD6] transition-colors cursor-pointer"
            >
              <span>Discuss a Similar Commission</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { HERO_CHAPTERS } from '../data/siteData';

interface HeroVideoCanvasProps {
  chapterIndex: number;
  slideIndex: number;
  isPlaying: boolean;
  isDark: boolean;
}

const CAMERA_PATHS = [
  { scaleFrom: 1.06, scaleTo: 1.0, xFrom: '0%', xTo: '-1.2%', yFrom: '0%', yTo: '-0.5%' },
  { scaleFrom: 1.0, scaleTo: 1.06, xFrom: '-1.1%', xTo: '0.4%', yFrom: '-0.3%', yTo: '0.3%' },
  { scaleFrom: 1.05, scaleTo: 1.0, xFrom: '0.8%', xTo: '-0.6%', yFrom: '0.4%', yTo: '-0.3%' },
];

/**
 * Clean Architectural Showreel Canvas for the Homepage Hero.
 * Displays luminous full-bleed project photography with GPU-composited motion
 * and calibrated asymmetric scrims for unobstructed visual clarity and AAA text contrast.
 */
export function HeroVideoCanvas({
  chapterIndex,
  slideIndex,
  isPlaying,
  isDark,
}: HeroVideoCanvasProps) {
  const prefersReducedMotion = useReducedMotion();
  const chapter = HERO_CHAPTERS[chapterIndex] || HERO_CHAPTERS[0];
  const slides = chapter.reelImages;
  const safeSlideIdx = slideIndex % slides.length;
  const currentSlide = slides[safeSlideIdx] || slides[0];
  const motionPath = CAMERA_PATHS[(chapterIndex + safeSlideIdx) % CAMERA_PATHS.length];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none bg-[#050810]">
      <AnimatePresence mode="sync">
        <motion.div
          key={`${chapter.id}-${currentSlide.src}`}
          initial={
            prefersReducedMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  scale: motionPath.scaleFrom,
                  x: motionPath.xFrom,
                  y: motionPath.yFrom,
                }
          }
          animate={
            prefersReducedMotion
              ? { opacity: isDark ? 0.88 : 0.96 }
              : {
                  opacity: isDark ? 0.9 : 0.96,
                  scale: isPlaying ? motionPath.scaleTo : motionPath.scaleFrom * 0.99,
                  x: isPlaying ? motionPath.xTo : motionPath.xFrom,
                  y: isPlaying ? motionPath.yTo : motionPath.yFrom,
                }
          }
          exit={{ opacity: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0.35 }
              : {
                  opacity: { duration: 0.85, ease: 'easeOut' },
                  scale: { duration: 6.5, ease: 'linear' },
                  x: { duration: 6.5, ease: 'linear' },
                  y: { duration: 6.5, ease: 'linear' },
                }
          }
          className="absolute inset-0"
        >
          <img
            src={currentSlide.src}
            alt={currentSlide.caption}
            fetchPriority="high"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Directional horizontal left contrast scrim for effortless H1 readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#040812]/90 via-[#050A16]/48 to-transparent"
      />

      {/* Clean floor scrim anchoring bottom text and chapter dock */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#040812] via-[#040812]/42 to-[#040812]/25"
      />
    </div>
  );
}

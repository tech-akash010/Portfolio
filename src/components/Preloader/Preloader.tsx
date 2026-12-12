import React, { useEffect, useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UiverseSquareLoader } from './UiverseSquareLoader';

declare global {
  interface Window {
    __akIntroActive?: boolean;
  }
}

interface PreloaderProps {
  onComplete?: () => void;
  forceShow?: boolean;
}

interface GreetingItem {
  text: string;
  rtl?: boolean;
  italic?: boolean;
}

const GREETINGS: GreetingItem[] = [
  { text: 'hello', italic: true },
  { text: 'নমস্কার' },
  { text: 'नमस्ते' },
  { text: 'bonjour', italic: true },
  { text: 'hola', italic: true },
  { text: 'こんにちは' },
  { text: '안녕하세요' },
  { text: 'ciao', italic: true },
  { text: 'hallo', italic: true },
  { text: 'مرحبا', rtl: true },
];

// Apple-style slow cadence: ~0.78s stroke reveal + calm hold + ~0.42s dissolve
const STEP_DURATION_MS = 1400;

export const Preloader: React.FC<PreloaderProps> = ({ onComplete, forceShow = false }) => {
  const [shouldShow, setShouldShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const active = !reduced || forceShow;
    window.__akIntroActive = active;
    return active;
  });
  const [index, setIndex] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  const hasTriggeredExit = useRef(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startExit = useCallback(() => {
    if (hasTriggeredExit.current) return;
    hasTriggeredExit.current = true;
    setIsExiting(true);

    // Signal Home hero opening animation to launch cleanly as the overlay dissolves
    window.__akIntroActive = false;
    window.dispatchEvent(new CustomEvent('ak-intro-ready'));

    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    exitTimerRef.current = setTimeout(() => {
      setShouldShow(false);
      if (onComplete) onComplete();
    }, 750);
  }, [onComplete]);

  // Step through greetings cleanly (each effect owns & cleans up its own timer for StrictMode safety)
  useEffect(() => {
    if (!shouldShow || isExiting) return;

    const isLast = index >= GREETINGS.length - 1;
    const delay = isLast ? STEP_DURATION_MS + 300 : STEP_DURATION_MS;

    const stepTimer = setTimeout(() => {
      if (isLast) {
        startExit();
      } else {
        setIndex((prev) => prev + 1);
      }
    }, delay);

    return () => clearTimeout(stepTimer);
  }, [shouldShow, isExiting, index, startExit]);

  // Handle reduced-motion skip + replay event listener
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion && !forceShow) {
      window.__akIntroActive = false;
      window.dispatchEvent(new CustomEvent('ak-intro-ready'));
      if (onComplete) onComplete();
    }

    const handleReplayEvent = () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      hasTriggeredExit.current = false;
      window.__akIntroActive = true;
      window.dispatchEvent(new CustomEvent('ak-intro-start'));
      setIsExiting(false);
      setIndex(0);
      setShouldShow(true);
    };

    window.addEventListener('ak-replay-intro', handleReplayEvent);
    return () => {
      window.removeEventListener('ak-replay-intro', handleReplayEvent);
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, [forceShow, onComplete]);

  // Keyboard skip (Escape / Space / Enter)
  useEffect(() => {
    if (!shouldShow || isExiting) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        startExit();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shouldShow, isExiting, startExit]);

  if (!shouldShow) return null;

  const currentGreeting = GREETINGS[index] || GREETINGS[0];
  const progressRatio = (index + 1) / GREETINGS.length;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.div
          key="multilingual-hello-intro"
          initial={{ opacity: 1, scale: 1 }}
          animate={
            isExiting
              ? { opacity: 0, scale: 1.035, filter: 'blur(6px)' }
              : { opacity: 1, scale: 1, filter: 'blur(0px)' }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          onClick={startExit}
          className={`fixed inset-0 z-50 flex flex-col justify-between bg-[#000000] text-[#ffffff] select-none overflow-hidden p-6 sm:p-10 md:p-14 ${
            isExiting ? 'pointer-events-none' : 'cursor-pointer'
          }`}
          aria-label="Portfolio Welcome Intro"
        >
          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-start w-full max-w-[1440px] mx-auto">
            <img
              src="/figma-assets/ak-nav.svg"
              alt="AK"
              width={58}
              height={44}
              className="h-7 sm:h-8 w-auto object-contain opacity-85"
            />
          </div>

          {/* Centered Loader + Apple-style Stroke-Wipe Multilingual Hello */}
          <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center gap-10 sm:gap-12 min-h-[260px]">
            <div className="py-2 scale-[0.8] sm:scale-[0.85] opacity-85">
              <UiverseSquareLoader />
            </div>

            <div className="min-h-[110px] sm:min-h-[130px] flex items-center justify-center px-4">
              <AnimatePresence mode="wait">
                <motion.span
                  key={currentGreeting.text}
                  dir={currentGreeting.rtl ? 'rtl' : 'ltr'}
                  initial={{
                    opacity: 0.2,
                    clipPath: currentGreeting.rtl
                      ? 'inset(0% 0% 0% 100%)'
                      : 'inset(0% 100% 0% 0%)',
                    scale: 0.98,
                  }}
                  animate={{
                    opacity: 1,
                    clipPath: 'inset(0% 0% 0% 0%)',
                    scale: 1,
                    transition: {
                      clipPath: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
                      opacity: { duration: 0.45, ease: 'easeOut' },
                      scale: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.97,
                    filter: 'blur(6px)',
                    transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                  }}
                  style={{
                    fontFamily: currentGreeting.italic
                      ? "'Playfair Display', Georgia, serif"
                      : "'Noto Sans Variable', 'Noto Sans', sans-serif",
                  }}
                  className={`inline-block px-3 py-2 text-5xl sm:text-7xl md:text-[88px] tracking-tight text-[#ffffff] leading-[1.15] ${
                    currentGreeting.italic ? 'italic font-normal' : 'font-medium'
                  }`}
                >
                  {currentGreeting.text}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          {/* Minimal Hairline Progress + Skip Cue */}
          <div className="relative z-10 flex flex-col items-center justify-center gap-4 w-full max-w-[1440px] mx-auto">
            <div className="w-28 h-[1.5px] bg-[#ffffff]/12 overflow-hidden">
              <motion.div
                className="h-full bg-[#fca311]"
                animate={{ width: `${progressRatio * 100}%` }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>

            <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#ffffff]/35">
              CLICK ANYWHERE OR PRESS ESC TO SKIP
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

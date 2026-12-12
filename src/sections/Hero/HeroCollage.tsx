import React, { useRef, useState, useEffect } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

export const HeroCollage: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [introReady, setIntroReady] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return !window.__akIntroActive;
  });

  useEffect(() => {
    if (!window.__akIntroActive) {
      setIntroReady(true);
    }

    const handleIntroStart = () => {
      setIntroReady(false);
    };

    const handleIntroReady = () => {
      setIntroReady(true);
    };

    window.addEventListener('ak-intro-start', handleIntroStart);
    window.addEventListener('ak-intro-ready', handleIntroReady);
    return () => {
      window.removeEventListener('ak-intro-start', handleIntroStart);
      window.removeEventListener('ak-intro-ready', handleIntroReady);
    };
  }, []);

  // Silky scroll-linked kinetic separation on typography & captions (portrait stays static)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.25,
  });
  const typographyY = useTransform(smoothProgress, [0, 1], [0, 68]);
  const typographyScale = useTransform(smoothProgress, [0, 1], [1, 0.95]);
  const typographyOpacity = useTransform(smoothProgress, [0, 0.85], [1, 0.35]);
  const captionY = useTransform(smoothProgress, [0, 1], [0, 32]);
  const ofAX = useTransform(smoothProgress, [0, 1], [0, -34]);
  const designerX = useTransform(smoothProgress, [0, 1], [0, 34]);
  const baselineProgress = useTransform(smoothProgress, [0, 0.6], [0.15, 1]);

  const ambientParticles = [
    { left: '14%', top: '26%', size: 4, color: 'bg-[#fca311]/55', duration: 6.5, delay: 0 },
    { left: '28%', top: '72%', size: 3, color: 'bg-[#35a7ff]/50', duration: 8, delay: 1.2 },
    { left: '72%', top: '22%', size: 4, color: 'bg-[#4ad66d]/50', duration: 7.2, delay: 0.6 },
    { left: '86%', top: '66%', size: 3, color: 'bg-[#ff6d1f]/55', duration: 7.8, delay: 1.8 },
    { left: '42%', top: '16%', size: 3, color: 'bg-[#ffffff]/35', duration: 9, delay: 2.1 },
  ];

  return (
    <section
      ref={heroRef}
      data-node-id="940:584"
      className="relative flex items-center pt-24 sm:pt-28 md:pt-32 pb-6 sm:pb-10 px-5 sm:px-10 md:px-14 lg:px-[73px] w-full overflow-x-clip"
    >
      {/* Floating Ambient Studio Coordinates (GPU drift, keeps portrait 100% static) */}
      {!prefersReducedMotion && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
          {ambientParticles.map((p, idx) => (
            <motion.span
              key={idx}
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={{
                y: [0, -28, 0],
                opacity: [0.2, 0.85, 0.2],
                scale: [0.85, 1.25, 0.85],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: 'easeInOut',
                repeat: Infinity,
              }}
              className={`absolute rounded-full ${p.color}`}
            />
          ))}
        </div>
      )}

      {/* Subtle Horizon Scan Rule (unclipped across full viewport width) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ y: ['15%', '85%', '15%'], opacity: [0, 0.28, 0] }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#fca311]/40 to-transparent z-0"
        />
      )}

      {/* Exact Figma 1293.53 × 362.57 Stage with proportional top/bottom headroom for Portrait (node 940:596) */}
      <div className="relative max-w-[1294px] mx-auto w-full pt-[13%] pb-[29%]">
        {/* Architectural Corner Registration Marks */}
        {!prefersReducedMotion && (
          <>
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
              animate={
                introReady
                  ? { opacity: 0.55, rotate: 0, scale: 1 }
                  : { opacity: 0, rotate: -90, scale: 0.5 }
              }
              transition={{ duration: 0.85, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute left-0 top-[6%] font-mono text-xs text-[#fca311] select-none"
            >
              +
            </motion.span>
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
              animate={
                introReady
                  ? { opacity: 0.55, rotate: 0, scale: 1 }
                  : { opacity: 0, rotate: 90, scale: 0.5 }
              }
              transition={{ duration: 0.85, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute right-0 top-[6%] font-mono text-xs text-[#ff6d1f] select-none"
            >
              +
            </motion.span>
          </>
        )}

        {/* Group 40451 (PORTFOLIO), T (940:595), and Portrait (940:596) Reference Box */}
        <div className="relative w-full aspect-[1293.53/362.57]">
          {/* Animated Typographic Layer Behind Static Portrait */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: typographyY, scale: typographyScale, opacity: typographyOpacity }
            }
            className="relative w-full h-full z-[1] origin-center will-change-transform"
          >
            {/* Wide PORTFOLIO Wordmark (940:585) — Synchronized Cinematic Reveal */}
            <motion.div
              data-node-id="940:585"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, clipPath: 'inset(100% 0 0 0)', y: 28, scale: 0.96 }
              }
              animate={
                introReady || prefersReducedMotion
                  ? { opacity: 1, clipPath: 'inset(0% 0 0 0)', y: 0, scale: 1 }
                  : { opacity: 0, clipPath: 'inset(100% 0 0 0)', y: 28, scale: 0.96 }
              }
              transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
              className="relative w-full h-full z-[1]"
            >
              <img
                src="/figma-assets/hero-940-portfolio.svg"
                alt="PORTFOLIO"
                width={1294}
                height={363}
                className="w-full h-full block select-none pointer-events-none"
              />
            </motion.div>

            {/* Giant T Layer (940:595) — Vertical Architectural Sweep */}
            <motion.div
              data-node-id="940:595"
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }
              }
              animate={
                introReady || prefersReducedMotion
                  ? { opacity: 1, clipPath: 'inset(0 0 0% 0)' }
                  : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }
              }
              transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.22 }}
              className="absolute left-[21.49%] top-[-3.31%] w-[47.89%] aspect-[619.5/373] z-[2] pointer-events-none select-none"
            >
              <img
                src="/figma-assets/hero-940-t.svg"
                alt=""
                width={620}
                height={373}
                aria-hidden="true"
                className="w-full h-full block"
              />
            </motion.div>
          </motion.div>

          {/* Static Foreground Portrait (940:596) — Pure Alpha Mask Fade, Zero Animation */}
          <div
            data-node-id="940:596"
            style={{
              maskImage: 'linear-gradient(to bottom, black 0%, black 70%, transparent 98%)',
              WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 70%, transparent 98%)',
            }}
            className="absolute left-[29.76%] top-[-46.34%] w-[46.00%] aspect-[595/945] z-10 pointer-events-none select-none overflow-hidden"
          >
            <img
              src="/figma-assets/hero-940-portrait.png"
              alt="Akash Kundu"
              className="absolute h-[185.75%] left-[-75.96%] max-w-none top-[-53.31%] w-[221.23%] pointer-events-none"
            />
          </div>
        </div>

        {/* Kinetic Flanked Sub-captions cleanly spaced below PORTFOLIO baseline */}
        <motion.div
          style={
            prefersReducedMotion
              ? { fontFamily: "'Qasira', 'Playfair Display', Georgia, serif" }
              : { y: captionY, fontFamily: "'Qasira', 'Playfair Display', Georgia, serif" }
          }
          className="relative z-20 flex items-baseline justify-between mt-[3.6%]"
        >
          <motion.span
            data-node-id="940:598"
            style={prefersReducedMotion ? undefined : { x: ofAX }}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: -36, letterSpacing: '0.28em' }
            }
            animate={
              introReady || prefersReducedMotion
                ? { opacity: 1, x: 0, letterSpacing: '-0.02em' }
                : { opacity: 0, x: -36, letterSpacing: '0.28em' }
            }
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
            className="text-lg sm:text-3xl md:text-4xl lg:text-[47.7px] leading-none text-[#fca311] select-none"
          >
            OF A
          </motion.span>
          <motion.span
            data-node-id="940:594"
            style={prefersReducedMotion ? undefined : { x: designerX }}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, x: 36, letterSpacing: '0.28em' }
            }
            animate={
              introReady || prefersReducedMotion
                ? { opacity: 1, x: 0, letterSpacing: '-0.02em' }
                : { opacity: 0, x: 36, letterSpacing: '0.28em' }
            }
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.36 }}
            className="text-lg sm:text-3xl md:text-4xl lg:text-[47.7px] leading-none text-[#ff6d1f] select-none"
          >
            DESIGNER
          </motion.span>
        </motion.div>

        {/* Scroll-expanding Baseline Rule */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX: baselineProgress }}
            className="relative z-20 mt-4 h-[1px] w-full origin-center bg-gradient-to-r from-[#fca311]/55 via-transparent to-[#ff6d1f]/55 opacity-70"
          />
        )}
      </div>
    </section>
  );
};

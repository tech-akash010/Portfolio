import React, { useEffect } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

export type BackgroundTheme =
  | 'midnight'
  | 'lapis'
  | 'sky'
  | 'emerald'
  | 'ocean'
  | 'editorial';

interface DynamicBackgroundProps {
  theme?: BackgroundTheme;
  className?: string;
  showGrid?: boolean;
  showNoise?: boolean;
  showRegistrationMarks?: boolean;
}

export const DynamicBackground: React.FC<DynamicBackgroundProps> = ({
  theme = 'midnight',
  className = '',
  showGrid = true,
  showNoise = true,
  showRegistrationMarks = true,
}) => {
  const prefersReducedMotion = useReducedMotion();

  // Whole-page silky GPU pointer spotlight (no container seams, zero paint thrashing)
  const pointerX = useMotionValue(
    typeof window !== 'undefined' ? window.innerWidth * 0.5 : 720
  );
  const pointerY = useMotionValue(
    typeof window !== 'undefined' ? window.innerHeight * 0.42 : 420
  );
  const smoothX = useSpring(pointerX, { stiffness: 80, damping: 28, mass: 1.15 });
  const smoothY = useSpring(pointerY, { stiffness: 80, damping: 28, mass: 1.15 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (e: PointerEvent) => {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [prefersReducedMotion, pointerX, pointerY]);

  // Multi-surface palette built around #000000, #14213d, #fca311, #35a7ff, #4ad66d, #e5e5e5, #ffffff
  const themeClasses: Record<BackgroundTheme, string> = {
    midnight: 'bg-[#000000] text-[#ffffff]',
    lapis: 'bg-[#14213d] text-[#ffffff]',
    sky: 'bg-[#0a2239] text-[#ffffff]',
    emerald: 'bg-[#072418] text-[#ffffff]',
    ocean: 'bg-[#082622] text-[#ffffff]',
    editorial: 'bg-[#0e2240] text-[#ffffff]',
  };

  const spotlightGradient: Record<BackgroundTheme, string> = {
    midnight:
      'radial-gradient(circle, rgba(252,163,17,0.14) 0%, rgba(255,109,31,0.06) 36%, transparent 70%)',
    lapis:
      'radial-gradient(circle, rgba(74,214,109,0.14) 0%, rgba(53,167,255,0.08) 38%, transparent 70%)',
    sky:
      'radial-gradient(circle, rgba(53,167,255,0.16) 0%, rgba(252,163,17,0.05) 38%, transparent 70%)',
    emerald:
      'radial-gradient(circle, rgba(74,214,109,0.15) 0%, rgba(53,167,255,0.06) 38%, transparent 70%)',
    ocean:
      'radial-gradient(circle, rgba(74,214,109,0.15) 0%, rgba(53,167,255,0.08) 38%, transparent 70%)',
    editorial:
      'radial-gradient(circle, rgba(53,167,255,0.15) 0%, rgba(255,109,31,0.06) 38%, transparent 70%)',
  };

  const gridLineColor: Record<BackgroundTheme, string> = {
    midnight: 'rgba(255, 255, 255, 0.045)',
    lapis: 'rgba(53, 167, 255, 0.075)',
    sky: 'rgba(53, 167, 255, 0.085)',
    emerald: 'rgba(74, 214, 109, 0.075)',
    ocean: 'rgba(74, 214, 109, 0.075)',
    editorial: 'rgba(53, 167, 255, 0.075)',
  };

  const markColor: Record<BackgroundTheme, string> = {
    midnight: '#fca311',
    lapis: '#35a7ff',
    sky: '#35a7ff',
    emerald: '#4ad66d',
    ocean: '#4ad66d',
    editorial: '#35a7ff',
  };

  const axisLabel: Record<BackgroundTheme, string> = {
    midnight: 'CORE.01',
    lapis: 'NAVY.02',
    sky: 'SKY.03',
    emerald: 'MINT.04',
    ocean: 'TEAL.05',
    editorial: 'COBALT.06',
  };

  return (
    <div
      className={`fixed inset-0 pointer-events-none -z-10 overflow-hidden transition-colors duration-700 ease-in-out ${
        themeClasses[theme] || themeClasses.midnight
      } ${className}`}
      aria-hidden="true"
    >
      {/* Delicate Swiss Grid Lines */}
      {showGrid && (
        <div
          className="absolute inset-0 transition-opacity duration-700"
          style={{
            backgroundImage: `
              linear-gradient(to right, ${gridLineColor[theme]} 1px, transparent 1px),
              linear-gradient(to bottom, ${gridLineColor[theme]} 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
          }}
        />
      )}

      {/* Whole-Page Smooth Cursor Aura Orb (GPU translate3d only) */}
      {!prefersReducedMotion && (
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
            background: spotlightGradient[theme] || spotlightGradient.midnight,
          }}
          className="hidden md:block absolute top-0 left-0 w-[920px] h-[920px] -ml-[460px] -mt-[460px] rounded-full will-change-transform"
        />
      )}

      {/* Gentle Ambient Breathing Bloom Across Full Viewport (opacity-only to keep GPU fast) */}
      {theme === 'midnight' && !prefersReducedMotion && (
        <motion.div
          animate={{ opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 8, ease: 'easeInOut', repeat: Infinity }}
          className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-[70vw] max-w-[960px] aspect-square rounded-full bg-[radial-gradient(circle,rgba(252,163,17,0.1)_0%,rgba(255,109,31,0.04)_42%,transparent_72%)]"
        />
      )}

      {/* Swiss Editorial Registration Marks & Coordinates */}
      {showRegistrationMarks && (
        <>
          <div className="absolute top-6 left-6 flex items-center gap-2 select-none opacity-40">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 0V12M0 6H12" stroke={markColor[theme]} strokeWidth="1" />
            </svg>
            <span className="font-mono text-[9px] tracking-widest uppercase">
              GRID: 48PX / LAT: 22.5726° N
            </span>
          </div>

          <div className="absolute top-6 right-6 hidden md:flex items-center gap-2 select-none opacity-40">
            <span className="font-mono text-[9px] tracking-widest uppercase">
              SYS // AK.2026 // {theme.toUpperCase()}
            </span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <circle cx="6" cy="6" r="4.5" stroke={markColor[theme]} strokeWidth="1" />
              <path d="M6 0V12M0 6H12" stroke={markColor[theme]} strokeWidth="0.8" />
            </svg>
          </div>

          <div className="absolute bottom-6 left-6 hidden md:flex items-center gap-3 select-none opacity-45">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#fca311]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#35a7ff]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ad66d]" />
            </div>
            <span className="font-mono text-[9px] tracking-widest uppercase">
              AXIS: {axisLabel[theme]}
            </span>
          </div>

          <div className="absolute bottom-6 right-6 select-none opacity-40">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 0V14M0 7H14" stroke={markColor[theme]} strokeWidth="1" />
              <circle cx="7" cy="7" r="2" fill={markColor[theme]} />
            </svg>
          </div>
        </>
      )}

      {/* Atmospheric Theme-Specific Color Blooms (Seamless full-viewport) */}
      {theme === 'lapis' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[18%] right-[8%] w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(74,214,109,0.12)_0%,rgba(53,167,255,0.06)_42%,transparent_72%)]" />
          <div className="absolute bottom-[10%] left-[5%] w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(53,167,255,0.1)_0%,transparent_70%)]" />
        </div>
      )}

      {theme === 'emerald' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-28 left-1/4 w-[580px] h-[580px] rounded-full bg-[radial-gradient(circle,rgba(74,214,109,0.15)_0%,transparent_70%)]" />
          <div className="absolute bottom-10 -right-24 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(53,167,255,0.1)_0%,transparent_70%)]" />
        </div>
      )}

      {theme === 'ocean' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-40 right-1/4 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(74,214,109,0.14)_0%,transparent_70%)]" />
          <div className="absolute bottom-0 -left-20 w-[480px] h-[480px] rounded-full bg-[radial-gradient(circle,rgba(53,167,255,0.14)_0%,transparent_70%)]" />
        </div>
      )}

      {theme === 'editorial' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(53,167,255,0.16)_0%,transparent_70%)]" />
          <div className="absolute top-1/3 -left-20 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,rgba(252,163,17,0.09)_0%,transparent_70%)]" />
        </div>
      )}
    </div>
  );
};

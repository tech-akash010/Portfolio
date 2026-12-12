import React, { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';

export type MarqueeVariant = 'sky' | 'mint' | 'amber' | 'navy';

interface MarqueeProps {
  text?: string[];
  speed?: 'normal' | 'slow' | 'fast';
  direction?: 'left' | 'right';
  variant?: MarqueeVariant;
  className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  text = ['DESIGN', 'DEVELOP', 'EXPLORE', 'EXPERIMENT', 'CREATE'],
  speed = 'normal',
  direction = 'left',
  variant = 'sky',
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Spring-smoothed scroll synchronization so ribbons glide cleanly with momentum
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    mass: 0.25,
  });

  const distancePct = {
    slow: 6,
    normal: 10,
    fast: 15,
  }[speed];

  const x = useTransform(
    smoothProgress,
    [0, 1],
    direction === 'left'
      ? ['0%', `-${distancePct}%`]
      : [`-${distancePct}%`, '0%']
  );

  const variantStyles: Record<
    MarqueeVariant,
    {
      container: string;
      text: string;
      separator: string;
      fadeLeft: string;
      fadeRight: string;
    }
  > = {
    sky: {
      container: 'bg-[#35a7ff] border-y border-[#000000]/15',
      text: 'text-[#000000]',
      separator: 'text-[#000000]/45',
      fadeLeft: 'from-[#35a7ff]',
      fadeRight: 'from-[#35a7ff]',
    },
    mint: {
      container: 'bg-[#4ad66d] border-y border-[#000000]/15',
      text: 'text-[#000000]',
      separator: 'text-[#000000]/45',
      fadeLeft: 'from-[#4ad66d]',
      fadeRight: 'from-[#4ad66d]',
    },
    amber: {
      container: 'bg-[#fca311] border-y border-[#000000]/15',
      text: 'text-[#000000]',
      separator: 'text-[#000000]/45',
      fadeLeft: 'from-[#fca311]',
      fadeRight: 'from-[#fca311]',
    },
    navy: {
      container: 'bg-[#14213d] border-y border-[#35a7ff]/30',
      text: 'text-[#ffffff]',
      separator: 'text-[#35a7ff]',
      fadeLeft: 'from-[#14213d]',
      fadeRight: 'from-[#14213d]',
    },
  };

  const styles = variantStyles[variant];
  const repeatedItems = [...text, ...text, ...text, ...text];

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden py-3 sm:py-4 select-none ${styles.container} ${className}`}
      aria-label="Section divider ribbon"
    >
      {/* Matching edge gradient fades */}
      <div
        className={`absolute left-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-r ${styles.fadeLeft} to-transparent z-10 pointer-events-none`}
      />
      <div
        className={`absolute right-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-l ${styles.fadeRight} to-transparent z-10 pointer-events-none`}
      />

      <motion.div style={{ x }} className="flex w-max will-change-transform">
        {repeatedItems.map((word, index) => (
          <div key={`${word}-${index}`} className="flex items-center shrink-0">
            <span
              className={`font-display text-lg sm:text-2xl md:text-4xl font-black tracking-tight px-3 sm:px-6 uppercase ${styles.text}`}
            >
              {word}
            </span>
            <span
              className={`font-mono text-base sm:text-xl px-1 sm:px-2 font-bold ${styles.separator}`}
            >
              //
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { useCursor } from '../../components/CustomCursor/CursorContext';
import { ArrowUpRight } from 'lucide-react';

export const AboutPreview: React.FC = () => {
  const { setCursorType, resetCursor } = useCursor();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="w-full py-16 sm:py-24 px-5 sm:px-10 md:px-14 lg:px-16 overflow-x-clip">
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1440px] mx-auto"
      >
        {/* Top Unboxed Header Band */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 mb-10 border-b border-[#ffffff]/15">
          <div className="flex items-end gap-5 sm:gap-7">
            <div className="w-[120px] sm:w-[155px] aspect-[220/129.219] select-none shrink-0">
              <img
                src="/figma-assets/about-me-title.svg"
                alt="HOLA!"
                width={220}
                height={129}
                className="w-full h-full block pointer-events-none"
              />
            </div>
            <div className="pb-1">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#4ad66d] block mb-1">
                PERSPECTIVE
              </span>
              <h2 className="font-big-shoulders font-bold text-3xl sm:text-5xl text-[#ffffff] tracking-tight leading-none">
                ABOUT ME<span className="text-[#fca311]">.</span>
              </h2>
            </div>
          </div>

          <p className="font-editorial italic text-lg sm:text-2xl text-[#e5e5e5]/80 leading-snug max-w-md md:text-right">
            &ldquo;Designing with intent. Building with clarity.&rdquo;
          </p>
        </div>

        {/* Full-Width Unboxed 12-Col Swiss Editorial Flow (Zero Boxes, Zero Gradients) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left 7 Cols: Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="space-y-5">
              <p className="font-display text-2xl sm:text-3xl md:text-[34px] font-bold text-[#ffffff] leading-[1.22] tracking-tight">
                I&apos;m <span className="text-[#fca311]">Akash Kundu (AK)</span> — a visual &amp; product designer shaping brand identities, editorial typography, and tactile digital experiences.
              </p>
              <p className="font-body text-sm sm:text-base md:text-lg text-[#e5e5e5]/75 leading-relaxed max-w-2xl">
                With a background in Computer Science Engineering, I bridge expressive Swiss visual direction and working front-end code—ensuring every grid, interaction, and line of type lands with intention.
              </p>
            </div>
          </div>

          {/* Right 5 Cols: Open Practice Statement & Full-Width Action Rows */}
          <div className="lg:col-span-5 lg:border-l lg:border-[#ffffff]/12 lg:pl-12 flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#4ad66d] block">
                A MIND IN MOTION
              </span>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#ffffff] leading-snug">
                Where grid tension meets engineered motion.
              </h3>
              <p className="font-body text-xs sm:text-sm text-[#e5e5e5]/60 leading-relaxed">
                Explore the complete timeline, creative toolkit, and leadership dossier—or reach out directly for collaborations.
              </p>
            </div>

            <div className="divide-y divide-[#ffffff]/12 border-t border-b border-[#ffffff]/12">
              <Link
                to="/about"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={resetCursor}
                className="group flex items-center justify-between py-4 text-[#ffffff] hover:text-[#fca311] transition-colors"
              >
                <span className="font-big-shoulders font-bold text-2xl sm:text-3xl tracking-tight">
                  READ FULL STORY
                </span>
                <span className="w-9 h-9 rounded-full bg-[#fca311] text-[#000000] group-hover:bg-[#ffffff] flex items-center justify-center transition-colors">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>

              <Link
                to="/connect"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={resetCursor}
                className="group flex items-center justify-between py-4 text-[#ffffff] hover:text-[#4ad66d] transition-colors"
              >
                <span className="font-big-shoulders font-bold text-2xl sm:text-3xl tracking-tight">
                  GET IN TOUCH
                </span>
                <span className="w-9 h-9 rounded-full border border-[#ffffff]/25 group-hover:border-[#4ad66d] group-hover:bg-[#4ad66d] group-hover:text-[#000000] flex items-center justify-center transition-all">
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useCursor } from '../../components/CustomCursor/CursorContext';
import { SwissProjectIndex } from '../../components/ProjectCard/SwissProjectIndex';
import { techProjects } from '../../data/projectsData';
import { TechSubcategory } from '../../types/project';
import { ArrowUpRight, Sparkles } from 'lucide-react';

const FILTER_OPTIONS: ('All' | TechSubcategory)[] = [
  'All',
  'Open Source',
  'Developer Tools',
  'Web Applications',
  'AI Applications',
];

export const SelectedWork: React.FC = () => {
  const { setCursorType, resetCursor } = useCursor();
  const [activeFilter, setActiveFilter] = useState<'All' | TechSubcategory>('All');

  const displayedProjects =
    activeFilter === 'All'
      ? techProjects
      : techProjects.filter((p) => p.subcategory === activeFilter);

  return (
    <section
      id="selected-work"
      className="scroll-mt-28 py-14 sm:py-24 px-5 sm:px-8 md:px-12 max-w-7xl mx-auto"
    >
      {/* Section Header: Swiss Monograph Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#ffffff]/15 pb-6 sm:pb-8 mb-6 sm:mb-8 gap-4 sm:gap-6"
      >
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#fca311] block mb-2 font-semibold">
            SELECTED SYSTEMS // 0{techProjects.length} INDEXED
          </span>
          <h2 className="font-questrial text-4xl sm:text-6xl md:text-7xl lg:text-[92px] font-normal tracking-[-0.04em] text-[#ffffff] leading-none">
            Featured Work<span className="text-[#fca311]">.</span>
          </h2>
          <p className="font-editorial italic text-base sm:text-xl text-[#e5e5e5]/70 mt-3 max-w-xl">
            Filter by discipline or select any project to inspect architectural blueprints and live source.
          </p>
        </div>

        {/* View Full Archive Action */}
        <motion.div
          whileHover={{ scale: 1.04, y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          className="w-full sm:w-auto"
        >
          <Link
            to="/projects"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={resetCursor}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-full border border-[#ffffff]/25 text-[#ffffff] hover:border-[#fca311] hover:text-[#fca311] font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer text-center"
          >
            <span>View Full Archive</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </motion.div>
      </motion.div>

      {/* Interactive Discipline Filter Bar */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto scrollbar-none pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap">
        {FILTER_OPTIONS.map((option) => {
          const count =
            option === 'All'
              ? techProjects.length
              : techProjects.filter((p) => p.subcategory === option).length;
          if (option !== 'All' && count === 0) return null;
          const isActive = activeFilter === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => setActiveFilter(option)}
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={resetCursor}
              className={`relative shrink-0 min-h-[38px] px-4 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer z-10 ${
                isActive
                  ? 'text-[#000000] font-bold'
                  : 'text-[#e5e5e5]/70 hover:text-[#ffffff] border border-[#ffffff]/15 bg-[#ffffff]/[0.02]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="workIndexFilter"
                  transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                  className="absolute inset-0 bg-[#fca311] rounded-full z-[-1]"
                />
              )}
              <span>
                {option} [{count}]
              </span>
            </button>
          );
        })}
      </div>

      {/* Swiss Interactive Ledger */}
      <SwissProjectIndex
        projects={displayedProjects}
        variant="midnight"
        showCategoryTag={true}
      />

      {/* Footnote Strip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="flex flex-col sm:flex-row items-center justify-between pt-6 text-xs font-mono text-[#e5e5e5]/50 border-t border-[#ffffff]/10 gap-2 mt-6"
      >
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-[#fca311]" />
          <span>
            SHOWING {displayedProjects.length} OF {techProjects.length} ENGINEERING SYSTEMS
          </span>
        </div>
        <Link
          to="/projects/design"
          onMouseEnter={() => setCursorType('hover')}
          onMouseLeave={resetCursor}
          className="text-[#fca311] hover:underline flex items-center gap-1 font-semibold cursor-pointer"
        >
          <span>EXPLORE DESIGN DOSSIER</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </motion.div>
    </section>
  );
};

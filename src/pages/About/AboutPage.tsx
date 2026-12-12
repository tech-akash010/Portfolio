import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  journeyTimeline,
  experienceAndLeadership,
} from '../../data/experienceData';
import { skillsData, SkillCategoryGroup } from '../../data/skillsData';
import { useCursor } from '../../components/CustomCursor/CursorContext';
import {
  ArrowUpRight,
  ChevronRight,
  Palette,
  Layers,
  PenTool,
  Eye,
} from 'lucide-react';

type SkillFilter = 'all' | SkillCategoryGroup['id'];

const DESIGN_PROCESS = [
  {
    step: '01',
    phase: 'DISCOVERY & AUDIT',
    subtitle: 'Narrative, tension & context',
    summary:
      'Studying brand voice, competitive patterns, historical typography references, and establishing the core visual metaphor before opening Figma.',
    deliverables: ['Visual Direction', 'Moodboards', 'Brand Archetype'],
    icon: Eye,
  },
  {
    step: '02',
    phase: 'GRID ARCHITECTURE',
    subtitle: 'Proportion & optical rhythm',
    summary:
      'Building strict modular grids pairing oversized display headlines with editorial serifs and monospace telemetry so layouts breathe.',
    deliverables: ['12-Col Grids', 'Type Scale', 'Color Tokens'],
    icon: Layers,
  },
  {
    step: '03',
    phase: 'ART DIRECTION',
    subtitle: 'Identity, texture & variants',
    summary:
      'Iterating across composition, halftone warmth, vector iconography, and component states—refining hierarchy at every pixel.',
    deliverables: ['UI Systems', 'Poster Print', 'Prototypes'],
    icon: PenTool,
  },
  {
    step: '04',
    phase: 'MOTION & CODE',
    subtitle: 'Kinetic craft to shipped UI',
    summary:
      'Bridging React, Tailwind, and Motion directly with Figma systems so interactive physics preserve the exact art direction.',
    deliverables: ['Motion Craft', 'Design QA', 'Live Web'],
    icon: Palette,
  },
];

export const AboutPage: React.FC = () => {
  const { setCursorType, resetCursor } = useCursor();

  const [activeProcessIdx, setActiveProcessIdx] = useState<number>(0);
  const [activeYearIdx, setActiveYearIdx] = useState<number>(2);
  const [activeSkillTab, setActiveSkillTab] = useState<SkillFilter>('design');

  const activeMilestone = journeyTimeline[activeYearIdx];
  const orderedSkillsData = [...skillsData].sort((a, b) => {
    const order = { design: 0, tools: 1, development: 2 };
    return order[a.id] - order[b.id];
  });
  const visibleSkillGroups =
    activeSkillTab === 'all'
      ? orderedSkillsData
      : orderedSkillsData.filter((group) => group.id === activeSkillTab);

  return (
    <div
      data-node-id="962:66"
      className="pt-28 sm:pt-36 md:pt-40 pb-24 px-5 sm:px-8 md:px-14 lg:px-[111px] max-w-[1440px] mx-auto min-h-screen text-[#ffffff]"
    >
      {/* 1. Opening Band: HOLA! + Bio & Primary Links */}
      <header className="border-b border-[#ffffff]/15 pb-14 sm:pb-16 mb-16 sm:mb-20">
        <div className="space-y-6 sm:space-y-8 max-w-3xl">
          <div className="space-y-5">
              <motion.div
                data-node-id="962:155"
                initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)', y: 12 }}
                animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)', y: 0 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="w-[165px] sm:w-[205px] md:w-[220px] aspect-[220/129.219] select-none"
              >
                <img
                  src="/figma-assets/about-me-title.svg"
                  alt="HOLA!"
                  width={220}
                  height={129}
                  className="w-full h-full block pointer-events-none"
                />
              </motion.div>

              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                  className="font-editorial italic text-2xl sm:text-4xl md:text-[42px] text-[#e5e5e5]/85 leading-[1.15]"
                >
                  Form, rhythm &amp; visual clarity<span className="text-[#fca311]">.</span>
                </motion.p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16 }}
              className="space-y-4 font-body text-base sm:text-lg text-[#e5e5e5]/80 leading-relaxed max-w-2xl"
            >
              <p>
                I&apos;m <strong className="text-[#ffffff] font-semibold">Akash Kundu (AK)</strong> — a multidisciplinary visual &amp; product designer and Computer Science Engineering student shaping brand identities, Swiss editorial posters, and tactile digital interfaces.
              </p>
              <p>
                Inspired by International Typographic Style and architectural minimalism, I build systems where grid tension, expressive typography, and negative space do the heavy lifting—using front-end code as an extension of the canvas.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <Link
                to="/projects"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={resetCursor}
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 bg-[#4ad66d] text-[#000000] font-mono text-xs uppercase tracking-wider font-bold rounded-full hover:bg-[#ffffff] transition-colors cursor-pointer"
              >
                <span>VIEW MY WORK</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                to="/connect"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={resetCursor}
                className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3 border border-[#ffffff]/20 text-[#ffffff] font-mono text-xs uppercase tracking-wider font-semibold rounded-full hover:border-[#fca311] hover:text-[#fca311] transition-colors cursor-pointer"
              >
                <span>COMMISSION A PROJECT</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </motion.div>
        </div>
      </header>

      {/* 2. Full-Width Edge-to-Edge Experience Timeline */}
      <section className="mb-20 sm:mb-24 w-screen relative left-1/2 -translate-x-1/2">
        <div className="border-b border-[#ffffff]/15 px-5 sm:px-8 md:px-14 lg:px-16 pb-4">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#4ad66d] block mb-1">
            DIRECTION &amp; LEADERSHIP
          </span>
          <h2 className="font-big-shoulders text-4xl sm:text-5xl font-bold text-[#ffffff] tracking-tight leading-none">
            EXPERIENCE<span className="text-[#fca311]">.</span>
          </h2>
        </div>

        <div className="divide-y divide-[#ffffff]/15 border-b border-[#ffffff]/15">
          {experienceAndLeadership.map((exp, idx) => {
            const hasMultipleRoles = exp.roles.length > 1;
            const primaryRole = exp.roles[0];

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="px-5 sm:px-8 md:px-14 lg:px-16 py-8 sm:py-10 flex items-start gap-5 sm:gap-7 hover:bg-[#ffffff]/[0.02] transition-colors"
              >
                {/* Organization Logo Slot (fixed left rail width so all text columns align) */}
                <div className="w-24 sm:w-28 shrink-0 flex items-center justify-start pt-0.5">
                  {exp.logoUrl ? (
                    <div
                      className={
                        exp.logoStyle === 'square-light'
                          ? 'w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#ffffff] p-1 flex items-center justify-center overflow-hidden shadow-sm'
                          : exp.logoStyle === 'square-dark'
                          ? 'w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#000000] border border-[#ffffff]/15 p-1 flex items-center justify-center overflow-hidden'
                          : 'w-24 sm:w-28 h-12 sm:h-14 rounded-xl bg-[#000000]/45 border border-[#ffffff]/15 px-2.5 py-2 flex items-center justify-center overflow-hidden'
                      }
                    >
                      <img
                        src={exp.logoUrl}
                        alt={`${exp.organization} logo`}
                        loading="lazy"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl border border-[#ffffff]/15 bg-[#000000]/45 flex items-center justify-center font-display font-black text-base sm:text-lg tracking-tight"
                      style={{ color: exp.accentColor }}
                    >
                      {exp.shortCode}
                    </div>
                  )}
                </div>

                {/* Organization & Role Progression Column */}
                <div className="flex-1 min-w-0">
                  {hasMultipleRoles ? (
                    <>
                      {/* Multi-Role Org Header */}
                      <div className="mb-6 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4">
                        <div>
                          <h3 className="font-display text-xl sm:text-2xl md:text-[26px] font-bold text-[#ffffff] leading-snug">
                            {exp.organization}
                          </h3>
                          <p className="font-mono text-xs sm:text-[13px] text-[#e5e5e5]/55 mt-1">
                            {exp.location}
                          </p>
                        </div>
                        <p className="font-mono text-xs sm:text-sm text-[#e5e5e5]/80 shrink-0">
                          {exp.totalPeriod}
                        </p>
                      </div>

                      {/* Connected LinkedIn Role Promotion Timeline */}
                      <div className="space-y-7">
                        {exp.roles.map((role, rIdx) => {
                          const isLast = rIdx === exp.roles.length - 1;
                          const isCurrent = role.period.includes('Present');
                          return (
                            <div key={`${exp.id}-${role.title}`} className="relative pl-7 sm:pl-8">
                              {/* Vertical Connecting Line between promoted roles */}
                              {!isLast && (
                                <span
                                  aria-hidden="true"
                                  className="absolute left-[5.5px] top-5 bottom-[-28px] w-[1.5px] bg-[#ffffff]/20"
                                />
                              )}

                              {/* Timeline Dot Node */}
                              <span
                                aria-hidden="true"
                                className="absolute left-0 top-2 w-3 h-3 rounded-full border-2"
                                style={{
                                  backgroundColor: isCurrent ? exp.accentColor : '#072418',
                                  borderColor: isCurrent ? exp.accentColor : 'rgba(255,255,255,0.45)',
                                }}
                              />

                              <div className="space-y-2">
                                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4">
                                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                                    <h4 className="font-display text-lg sm:text-xl font-bold text-[#ffffff]">
                                      {role.title}
                                    </h4>
                                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#4ad66d]">
                                      · {role.employmentType}
                                    </span>
                                  </div>

                                  <p className="font-mono text-xs sm:text-sm text-[#e5e5e5]/65 shrink-0">
                                    {role.period}
                                    {role.duration ? ` · ${role.duration}` : ''}
                                  </p>
                                </div>

                                <p className="font-body text-sm sm:text-base text-[#e5e5e5]/80 leading-relaxed pt-0.5 max-w-4xl">
                                  {role.description}
                                </p>

                                {role.skills.length > 0 && (
                                  <div className="pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs sm:text-[13px] text-[#e5e5e5]/60">
                                    {role.skills.map((skill, sIdx) => (
                                      <React.Fragment key={skill}>
                                        <span>{skill}</span>
                                        {sIdx < role.skills.length - 1 && (
                                          <span className="text-[#4ad66d]/45">•</span>
                                        )}
                                      </React.Fragment>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    /* Single-Role LinkedIn Card Layout */
                    <div className="space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 sm:gap-4">
                        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                          <h3 className="font-display text-xl sm:text-2xl md:text-[26px] font-bold text-[#ffffff]">
                            {primaryRole.title}
                          </h3>
                          <span className="font-mono text-[11px] uppercase tracking-wider text-[#4ad66d]">
                            · {primaryRole.employmentType}
                          </span>
                        </div>

                        <p className="font-mono text-xs sm:text-sm text-[#e5e5e5]/65 shrink-0">
                          {exp.totalPeriod}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <p className="font-body text-sm sm:text-base text-[#e5e5e5]/90 font-medium">
                          {exp.organization}
                        </p>
                        <span className="text-[#ffffff]/25">·</span>
                        <p className="font-mono text-xs sm:text-[13px] text-[#e5e5e5]/55">
                          {exp.location}
                        </p>
                      </div>

                      <p className="font-body text-sm sm:text-base text-[#e5e5e5]/80 leading-relaxed pt-1.5 max-w-4xl">
                        {primaryRole.description}
                      </p>

                      {primaryRole.skills.length > 0 && (
                        <div className="pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs sm:text-[13px] text-[#e5e5e5]/60">
                          {primaryRole.skills.map((skill, sIdx) => (
                            <React.Fragment key={skill}>
                              <span>{skill}</span>
                              {sIdx < primaryRole.skills.length - 1 && (
                                <span className="text-[#4ad66d]/45">•</span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. Design Methodology: Architectural 4-Column Phase Grid */}
      <section className="mb-20 sm:mb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#ffffff]/15 pb-4 mb-8 gap-3">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#fca311] block mb-1">
              METHODOLOGY
            </span>
            <h2 className="font-big-shoulders text-4xl sm:text-5xl font-bold text-[#ffffff] tracking-tight leading-none">
              HOW I DESIGN<span className="text-[#fca311]">.</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-[#e5e5e5]/50">
            FROM VISUAL AUDIT TO LIVE EXECUTION
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#ffffff]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#ffffff]/15 bg-[#000000]/30">
          {DESIGN_PROCESS.map((item, idx) => {
            const isActive = idx === activeProcessIdx;
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                onClick={() => setActiveProcessIdx(idx)}
                onMouseEnter={() => {
                  setActiveProcessIdx(idx);
                  setCursorType('hover');
                }}
                onMouseLeave={resetCursor}
                className={`p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-300 cursor-pointer ${
                  isActive ? 'bg-[#4ad66d]/[0.09]' : 'hover:bg-[#ffffff]/[0.03]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-mono text-xs font-bold ${
                        isActive ? 'text-[#4ad66d]' : 'text-[#e5e5e5]/45'
                      }`}
                    >
                      PHASE {item.step}
                    </span>
                    <Icon
                      className={`w-4 h-4 transition-colors ${
                        isActive ? 'text-[#4ad66d]' : 'text-[#e5e5e5]/35'
                      }`}
                    />
                  </div>

                  <div>
                    <h3 className="font-big-shoulders text-2xl font-bold tracking-tight text-[#ffffff]">
                      {item.phase}
                    </h3>
                    <p className="font-editorial italic text-sm text-[#e5e5e5]/65 mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>

                  <p className="font-body text-xs sm:text-sm text-[#e5e5e5]/80 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#ffffff]/10 font-mono text-[10px]">
                  {item.deliverables.map((del) => (
                    <span
                      key={del}
                      className="px-2 py-0.5 rounded border border-[#ffffff]/12 text-[#e5e5e5]/70"
                    >
                      {del}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Interactive Creative Evolution Timeline */}
      <section className="mb-20 sm:mb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#ffffff]/15 pb-4 mb-8 gap-3">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#35a7ff] block mb-1">
              CHRONICLE
            </span>
            <h2 className="font-big-shoulders text-4xl sm:text-5xl font-bold text-[#ffffff] tracking-tight leading-none">
              CREATIVE EVOLUTION<span className="text-[#fca311]">.</span>
            </h2>
          </div>
          <span className="font-mono text-xs text-[#e5e5e5]/50">
            SELECT A YEAR TO INSPECT MILESTONE
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 mb-8">
          {journeyTimeline.map((item, idx) => {
            const isActive = idx === activeYearIdx;
            return (
              <button
                key={item.year}
                type="button"
                onClick={() => setActiveYearIdx(idx)}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={resetCursor}
                className={`min-h-[56px] p-4 text-left border-b-2 transition-all cursor-pointer group ${
                  isActive
                    ? 'border-[#fca311] bg-[#14213d]/35'
                    : 'border-[#ffffff]/15 hover:border-[#ffffff]/40 bg-transparent'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-display text-2xl sm:text-3xl font-black transition-colors ${
                      isActive
                        ? 'text-[#fca311]'
                        : 'text-[#ffffff]/60 group-hover:text-[#ffffff]'
                    }`}
                  >
                    {item.year}
                  </span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      item.status === 'in-progress'
                        ? 'bg-[#fca311] animate-pulse'
                        : isActive
                        ? 'bg-[#ffffff]'
                        : 'bg-[#ffffff]/20'
                    }`}
                  />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-[#e5e5e5]/55 block mt-1 truncate">
                  {item.status}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeMilestone.year}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-6 border-b border-[#ffffff]/15 items-start"
          >
            <div className="lg:col-span-4 flex items-baseline gap-4">
              <span className="font-display text-6xl sm:text-7xl font-black text-[#fca311]/90 leading-none tracking-tighter">
                {activeMilestone.year}
              </span>
              <span className="font-mono text-xs uppercase tracking-widest text-[#e5e5e5]/60">
                // {activeMilestone.status}
              </span>
            </div>

            <div className="lg:col-span-8 space-y-3">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#ffffff] tracking-tight">
                  {activeMilestone.title}
                </h3>
                <p className="font-editorial italic text-lg text-[#e5e5e5]/75 mt-0.5">
                  {activeMilestone.subtitle}
                </p>
              </div>

              <p className="font-body text-sm sm:text-base text-[#e5e5e5]/85 leading-relaxed max-w-3xl">
                {activeMilestone.description}
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs text-[#fca311]/90">
                {activeMilestone.tags.map((tag, idx) => (
                  <React.Fragment key={tag}>
                    <span>{tag}</span>
                    {idx < activeMilestone.tags.length - 1 && (
                      <span className="text-[#ffffff]/25">•</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 5. Interactive Creative Toolkit & Mediums */}
      <section className="mb-20 sm:mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#ffffff]/15 pb-5 mb-8 gap-4">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#fca311] block mb-1">
              CRAFT &amp; DISCIPLINES
            </span>
            <h2 className="font-big-shoulders text-4xl sm:text-5xl font-bold text-[#ffffff] tracking-tight leading-none">
              TOOLKIT &amp; MEDIUMS<span className="text-[#fca311]">.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
            {(
              [
                { id: 'design', label: 'DESIGN' },
                { id: 'tools', label: 'TOOLS' },
                { id: 'development', label: 'ENGINEERING' },
                { id: 'all', label: 'VIEW ALL' },
              ] as const
            ).map((tab) => {
              const isActive = activeSkillTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSkillTab(tab.id)}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={resetCursor}
                  className={`min-h-[40px] px-4 py-2 rounded-full border transition-all cursor-pointer font-semibold tracking-wider text-[11px] ${
                    isActive
                      ? 'bg-[#4ad66d] text-[#000000] border-[#4ad66d]'
                      : 'border-[#ffffff]/15 text-[#e5e5e5]/70 hover:border-[#4ad66d]/60 hover:text-[#ffffff]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeSkillTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28 }}
            className="space-y-10"
          >
            {visibleSkillGroups.map((group) => (
              <div key={group.id} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <h3 className="font-display text-lg font-bold text-[#4ad66d] tracking-wider uppercase">
                    {group.title}
                  </h3>
                  <p className="font-mono text-[11px] text-[#e5e5e5]/50">
                    {group.subtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="py-4 border-b border-[#ffffff]/10 flex flex-col justify-between gap-1.5 group hover:border-[#fca311]/60 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-display font-bold text-base text-[#ffffff] group-hover:text-[#fca311] transition-colors flex items-center gap-2">
                          {skill.name}
                          {skill.highlight && (
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-[#4ad66d]"
                              title="Primary Craft"
                            />
                          )}
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-widest text-[#e5e5e5]/45">
                          {skill.level}
                        </span>
                      </div>
                      <p className="font-body text-xs text-[#e5e5e5]/70 leading-relaxed">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 6. Designer Collaboration Callout */}
      <div className="pt-14 text-center space-y-5 border-t border-[#ffffff]/15">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#fca311] block">
          COMMISSIONS &amp; COLLABORATION
        </span>
        <h3 className="font-display text-2xl sm:text-4xl font-black text-[#ffffff] tracking-tight">
          Have a brand, interface, or visual story to shape<span className="text-[#fca311]">?</span>
        </h3>
        <p className="font-body text-sm sm:text-base text-[#e5e5e5]/70 max-w-lg mx-auto leading-relaxed font-normal">
          Always open to art direction commissions, design system collaborations, and ambitious product concepts.
        </p>
        <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/connect"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={resetCursor}
            className="min-h-[44px] inline-flex items-center gap-2 px-7 py-3.5 bg-[#fca311] text-[#000000] font-mono text-xs uppercase tracking-wider font-bold rounded-full hover:bg-[#ffffff] transition-colors cursor-pointer"
          >
            <span>START A DESIGN BRIEF</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/projects/design"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={resetCursor}
            className="min-h-[44px] inline-flex items-center gap-2 px-6 py-3.5 border border-[#ffffff]/20 text-[#ffffff] font-mono text-xs uppercase tracking-wider font-semibold rounded-full hover:border-[#fca311] hover:text-[#fca311] transition-colors cursor-pointer"
          >
            <span>VIEW DESIGN DOSSIER</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

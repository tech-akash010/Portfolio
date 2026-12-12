import React, { useRef, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { techProjects } from '../../data/projectsData';
import { SwissProjectIndex } from '../../components/ProjectCard/SwissProjectIndex';
import { useCursor } from '../../components/CustomCursor/CursorContext';
import { ArrowUpRight, Code2, Palette } from 'lucide-react';

const GithubIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const ProjectsIndexPage: React.FC = () => {
  const { setCursorType, resetCursor } = useCursor();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('All');

  const subcategories = useMemo(() => {
    const unique = Array.from(new Set(techProjects.map((p) => p.subcategory)));
    return ['All', ...unique];
  }, []);

  const filteredTechProjects = useMemo(() => {
    if (selectedSubcategory === 'All') return techProjects;
    return techProjects.filter((p) => p.subcategory === selectedSubcategory);
  }, [selectedSubcategory]);

  // Smooth scroll-linked spatial recession on WORKSPACE lockup
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
    mass: 0.35,
  });
  const lockupY = useTransform(smoothProgress, [0, 1], [0, 72]);
  const lockupScale = useTransform(smoothProgress, [0, 1], [1, 0.93]);
  const lockupOpacity = useTransform(smoothProgress, [0, 0.88], [1, 0.25]);
  const shortcutsY = useTransform(smoothProgress, [0, 1], [0, 28]);

  const workspaceLetters = [
    {
      id: '940:632',
      alt: 'W',
      src: '/figma-assets/ws-w.svg',
      width: 256,
      height: 318,
      boxStyle: { left: '0%', top: '0%', width: '24.830%', height: '100%' },
    },
    {
      id: '940:633',
      alt: 'O',
      src: '/figma-assets/ws-o.svg',
      width: 116,
      height: 274,
      boxStyle: { left: '15.938%', top: '13.836%', width: '11.273%', height: '86.164%' },
    },
    {
      id: '940:634',
      alt: 'R',
      src: '/figma-assets/ws-r.svg',
      width: 86,
      height: 318,
      boxStyle: { left: '28.766%', top: '0%', width: '8.358%', height: '100%' },
    },
    {
      id: '940:635',
      alt: 'K',
      src: '/figma-assets/ws-k.svg',
      width: 91,
      height: 274,
      boxStyle: { left: '39.942%', top: '13.836%', width: '8.844%', height: '86.164%' },
    },
    {
      id: '940:636',
      alt: 'S',
      src: '/figma-assets/ws-s.svg',
      width: 86,
      height: 318,
      boxStyle: { left: '53.741%', top: '0%', width: '8.358%', height: '100%' },
    },
    {
      id: '940:637',
      alt: 'P',
      src: '/figma-assets/ws-p.svg',
      width: 83,
      height: 318,
      boxStyle: { left: '64.917%', top: '0%', width: '8.066%', height: '100%' },
    },
  ];

  const workspaceShortcuts = [
    {
      id: '944:861',
      label: 'DESIGNS',
      to: '/projects/design',
      src: '/figma-assets/ws-designs.svg',
      width: 152,
      height: 47,
      accentBar: 'bg-[#ff6d1f]',
      imgClass: 'brightness-0 invert',
    },
    {
      id: '944:860',
      label: 'TECH STUFF',
      to: '/projects/technology',
      src: '/figma-assets/ws-techstuff.svg',
      width: 206,
      height: 47,
      accentBar: 'bg-[#35a7ff]',
      imgClass: '',
    },
    {
      id: '944:859',
      label: 'BLOGS',
      to: '/blog',
      src: '/figma-assets/ws-blogs.svg',
      width: 115,
      height: 47,
      accentBar: 'bg-[#4ad66d]',
      imgClass: '',
    },
  ];

  const aceLetters = ['A', 'C', 'E'];

  return (
    <div className="text-[#ffffff] min-h-screen">
      {/* Full-Bleed Landing Hero Section from Figma Workspace (node 940:609) */}
      <section
        ref={heroRef}
        data-node-id="940:609"
        className="relative w-full min-h-[100svh] flex flex-col overflow-x-clip"
      >
        <div className="flex-1 flex flex-col justify-between max-w-[1440px] mx-auto w-full px-5 sm:px-10 md:px-14 lg:px-16 pt-28 sm:pt-36 md:pt-40 pb-10 sm:pb-14">
          {/* Center Interactive Kinetic WORKSPACE Lockup */}
          <div className="relative z-10 flex-1 flex items-center justify-center py-8 sm:py-12">
            <motion.div
              style={
                prefersReducedMotion
                  ? { containerType: 'inline-size', perspective: 1200 }
                  : {
                      containerType: 'inline-size',
                      perspective: 1200,
                      y: lockupY,
                      scale: lockupScale,
                      opacity: lockupOpacity,
                    }
              }
              className="relative w-full max-w-[1030px] aspect-[1029/318] select-none origin-center will-change-transform"
              aria-label="WORKSPACE"
            >
              {workspaceLetters.map((letter, idx) => (
                <motion.div
                  key={letter.id}
                  data-node-id={letter.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 1 }
                      : {
                          opacity: 0,
                          y: idx % 2 === 0 ? -36 : 36,
                          rotateX: idx % 2 === 0 ? 48 : -48,
                          scale: 0.9,
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    rotateX: 0,
                    scale: 1,
                  }}
                  whileHover={
                    prefersReducedMotion
                      ? undefined
                      : {
                          y: -14,
                          rotateY: idx % 2 === 0 ? -14 : 14,
                          rotate: idx % 2 === 0 ? -3 : 3,
                          scale: 1.06,
                        }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 155,
                    damping: 18,
                    delay: 0.055 * idx,
                  }}
                  style={letter.boxStyle}
                  className="absolute cursor-default will-change-transform"
                >
                  <img
                    src={letter.src}
                    alt={letter.alt}
                    width={letter.width}
                    height={letter.height}
                    className="w-full h-full block pointer-events-none"
                  />
                </motion.div>
              ))}

              {/* Animated Interactive Green ACE Suffix */}
              <div
                data-node-id="940:638"
                style={{
                  left: '85.714%',
                  bottom: '0%',
                  fontSize: '24.295cqw',
                  lineHeight: 0.79,
                  fontFamily: "'Big Shoulders Display', 'Big Shoulders Text', sans-serif",
                }}
                className="absolute -translate-x-1/2 font-bold text-[#4ad66d] text-center whitespace-nowrap flex items-end"
              >
                {aceLetters.map((char, idx) => (
                  <motion.span
                    key={char}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 34, scale: 0.92 }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1, y: 0 }
                        : {
                            opacity: 1,
                            y: [0, -5, 0],
                            scale: 1,
                          }
                    }
                    whileHover={
                      prefersReducedMotion
                        ? undefined
                        : {
                            y: -14,
                            scale: 1.06,
                            color: '#ffffff',
                          }
                    }
                    transition={{
                      opacity: { duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.28 + idx * 0.06 },
                      scale: { type: 'spring', stiffness: 160, damping: 20, delay: 0.28 + idx * 0.06 },
                      y: prefersReducedMotion
                        ? undefined
                        : {
                            duration: 3.8,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: 0.8 + idx * 0.22,
                          },
                    }}
                    className="inline-block cursor-default will-change-transform"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom 3 Interactive Shortcuts (node 944:863) + Animated Scroll Cue */}
          <motion.div
            style={prefersReducedMotion ? undefined : { y: shortcutsY }}
            className="relative z-10 w-full flex flex-col items-center gap-6 pt-8 sm:pt-12"
          >
            <div
              data-node-id="944:863"
              className="w-full max-w-[992px] mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-8 sm:gap-12"
            >
              {workspaceShortcuts.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.7,
                    ease: [0.16, 1, 0.3, 1],
                    delay: 0.35 + idx * 0.07,
                  }}
                >
                  <Link
                    data-node-id={item.id}
                    to={item.to}
                    aria-label={item.label}
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={resetCursor}
                    className="group relative inline-flex flex-col items-center py-2.5 px-3 transition-transform duration-300 ease-out hover:-translate-y-1.5"
                  >
                    <img
                      src={item.src}
                      alt={item.label}
                      width={item.width}
                      height={item.height}
                      className={`relative z-10 h-7 sm:h-9 md:h-[46px] w-auto block ${item.imgClass}`}
                    />
                    <span
                      className={`relative z-10 mt-2.5 h-[2px] w-0 group-hover:w-full transition-all duration-300 ease-out ${item.accentBar}`}
                    />
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Minimal Animated Scroll Cue Bead */}
            {!prefersReducedMotion && (
              <div aria-hidden="true" className="relative h-7 w-[1px] bg-[#ffffff]/15 overflow-hidden">
                <motion.span
                  animate={{ y: ['-100%', '220%'] }}
                  transition={{ duration: 2.0, ease: 'easeInOut', repeat: Infinity }}
                  className="block w-full h-3 bg-gradient-to-b from-transparent via-[#4ad66d] to-transparent"
                />
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Main Work Archive & Engineering Index */}
      <div className="relative z-10 pt-20 sm:pt-28 pb-20 sm:pb-28 px-5 sm:px-10 md:px-14 lg:px-16 max-w-[1440px] mx-auto border-t border-[#ffffff]/12">
        {/* Unboxed Editorial Works Archive Header + Discipline Links */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="pb-10 sm:pb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="space-y-4">
            <div className="overflow-hidden">
              <motion.h1
                initial={prefersReducedMotion ? { y: 0 } : { y: '100%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="font-big-shoulders text-5xl sm:text-7xl md:text-[84px] font-bold tracking-tight text-[#ffffff] leading-[0.88] uppercase"
              >
                WORKS ARCHIVE<span className="text-[#fca311]">.</span>
              </motion.h1>
            </div>

            <p className="font-editorial italic text-base sm:text-xl text-[#e5e5e5]/70 max-w-xl leading-relaxed">
              Software engineering platforms, developer tools, algorithmic engines, and visual direction studies.
            </p>
          </div>

          {/* Direct Discipline Portals */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/projects/technology"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={resetCursor}
              className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#35a7ff]/35 bg-[#35a7ff]/[0.08] hover:bg-[#35a7ff] text-[#ffffff] hover:text-[#000000] font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-300"
            >
              <Code2 className="w-3.5 h-3.5 text-[#35a7ff] group-hover:text-[#000000] transition-colors" />
              <span>TECHNOLOGY SYSTEMS</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <Link
              to="/projects/design"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={resetCursor}
              className="group inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-[#4ad66d]/35 bg-[#4ad66d]/[0.08] hover:bg-[#4ad66d] text-[#ffffff] hover:text-[#000000] font-mono text-xs uppercase tracking-wider font-semibold transition-all duration-300"
            >
              <Palette className="w-3.5 h-3.5 text-[#4ad66d] group-hover:text-[#000000] transition-colors" />
              <span>DESIGN DOSSIER</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </motion.div>

        {/* Engineering Index Header + Filter Strip */}
        <div className="border-y border-[#ffffff]/15 py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <h2 className="font-big-shoulders text-3xl sm:text-4xl font-bold text-[#ffffff] tracking-tight leading-none">
              ENGINEERING INDEX<span className="text-[#fca311]">.</span>
            </h2>
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.16em] text-[#e5e5e5]/45">
              Architecture &amp; Case Studies
            </span>
          </div>

          {/* Interactive Discipline Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {subcategories.map((sub) => {
              const isActive = selectedSubcategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => setSelectedSubcategory(sub)}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={resetCursor}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#fca311] text-[#000000] font-bold'
                      : 'border border-[#ffffff]/15 text-[#e5e5e5]/70 hover:border-[#ffffff]/40 hover:text-[#ffffff]'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Content: Unboxed Swiss Index Ledger */}
        <SwissProjectIndex
          projects={filteredTechProjects}
          variant="midnight"
          showCategoryTag={true}
        />

        {/* Bottom Open Source & Design Navigation Bar */}
        <div className="pt-10 mt-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="font-big-shoulders font-bold text-2xl sm:text-3xl text-[#ffffff] tracking-tight leading-none">
              FOLLOW LIVE CODE ON GITHUB
            </h3>
            <p className="font-mono text-[11px] sm:text-xs text-[#e5e5e5]/55 uppercase tracking-[0.12em]">
              Open commits, repositories &amp; architectural builds
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/tech-akash010"
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setCursorType('external')}
              onMouseLeave={resetCursor}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#fca311] text-[#000000] font-mono text-xs uppercase tracking-wider font-bold hover:bg-[#ffffff] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GITHUB PROFILE</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <Link
              to="/projects/design"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={resetCursor}
              className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-[#ffffff]/25 text-[#ffffff] font-mono text-xs uppercase tracking-wider hover:border-[#4ad66d] hover:text-[#4ad66d] transition-colors"
            >
              <Palette className="w-4 h-4 text-[#4ad66d]" />
              <span>DESIGN DOSSIER</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { useCursor } from '../../components/CustomCursor/CursorContext';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

interface PosterExhibit {
  id: string;
  src: string;
  title: string;
  discipline: string;
}

const ROW_ONE_POSTERS: PosterExhibit[] = [
  {
    id: 'dp-r1-01',
    src: '/figma-assets/dp-r1-01.png',
    title: 'En-Joy The Journey',
    discipline: 'Editorial Travel Poster',
  },
  {
    id: 'dp-r1-02',
    src: '/figma-assets/dp-r1-02.png',
    title: 'Lewis Hamilton // Ferrari',
    discipline: 'Motorsport Art Direction',
  },
  {
    id: 'dp-r1-03',
    src: '/figma-assets/dp-r1-03.png',
    title: 'BMW M4 GT4',
    discipline: 'Automotive Swiss Study',
  },
  {
    id: 'dp-r1-04',
    src: '/figma-assets/dp-r1-04.png',
    title: 'Money Heist — La Casa De Papel',
    discipline: 'Pop-Culture Key Visual',
  },
  {
    id: 'dp-r1-05',
    src: '/figma-assets/dp-r1-05.png',
    title: "Hacktoberfest '26 — Special Edition",
    discipline: 'Event Editorial Print',
  },
  {
    id: 'dp-r1-06',
    src: '/figma-assets/dp-r1-06.png',
    title: "Hacktoberfest '26 — Opening Night",
    discipline: 'Campaign Visual Identity',
  },
  {
    id: 'dp-r1-07',
    src: '/figma-assets/dp-r1-07.png',
    title: 'Virat Kohli // 18 Legend',
    discipline: 'Athlete Editorial Monograph',
  },
  {
    id: 'dp-r1-08',
    src: '/figma-assets/dp-r1-08.png',
    title: 'Design Lead — Akash Kundu',
    discipline: 'Chapter Brand System',
  },
];

const ROW_TWO_POSTERS: PosterExhibit[] = [
  {
    id: 'dp-r2-01',
    src: '/figma-assets/dp-r2-01.png',
    title: "Hacktoberfest '26 — Dispatch",
    discipline: 'Newspaper Collage Poster',
  },
  {
    id: 'dp-r2-02',
    src: '/figma-assets/dp-r2-02.png',
    title: "Hacktoberfest '26 — Chapter Study",
    discipline: 'Event Announcement',
  },
  {
    id: 'dp-r2-03',
    src: '/figma-assets/dp-r2-03.png',
    title: 'Virat Kohli // Championship Archive',
    discipline: 'Sports Typography Study',
  },
  {
    id: 'dp-r2-04',
    src: '/figma-assets/dp-r2-04.png',
    title: 'Algorand Chapter // Design Lead',
    discipline: 'Identity & Portrait Direction',
  },
  {
    id: 'dp-r2-05',
    src: '/figma-assets/dp-r2-05.png',
    title: 'Overthinking — Design 07',
    discipline: 'Monochrome Visual Essay',
  },
];

const ALL_POSTERS: PosterExhibit[] = [...ROW_ONE_POSTERS, ...ROW_TWO_POSTERS];

export const DesignProjectsPage: React.FC = () => {
  const { setCursorType, resetCursor } = useCursor();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const ribbonsRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ribbonsRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.35,
  });
  const ribbonOneShift = useTransform(smoothProgress, [0, 1], [35, -85]);
  const ribbonTwoShift = useTransform(smoothProgress, [0, 1], [-35, 85]);

  const rowOneLoop = [...ROW_ONE_POSTERS, ...ROW_ONE_POSTERS];
  const rowTwoLoop = [...ROW_TWO_POSTERS, ...ROW_TWO_POSTERS, ...ROW_TWO_POSTERS, ...ROW_TWO_POSTERS];

  const openLightbox = (id: string) => {
    const idx = ALL_POSTERS.findIndex((p) => p.id === id);
    if (idx !== -1) setSelectedIndex(idx);
  };

  useEffect(() => {
    if (selectedIndex === null) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev === null ? null : (prev + 1) % ALL_POSTERS.length));
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + ALL_POSTERS.length) % ALL_POSTERS.length
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  const activePoster = selectedIndex !== null ? ALL_POSTERS[selectedIndex] : null;

  return (
    <div data-node-id="940:751" className="min-h-screen text-[#ffffff] pt-28 sm:pt-36 md:pt-40 pb-16 sm:pb-24 overflow-hidden">
      {/* Centered Figma DESIGNS Wordmark (node 944:864) */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-14 lg:px-16 mb-12 sm:mb-16 md:mb-20 flex flex-col items-center">
        <motion.div
          data-node-id="944:864"
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, clipPath: 'inset(0 100% 0 0)', scale: 0.94 }
          }
          animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)', scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="w-[210px] sm:w-[280px] md:w-[334.25px] aspect-[334.25/170]"
        >
          <img
            src="/figma-assets/design-page-title.svg"
            alt="DESIGNS"
            width={334}
            height={170}
            className="w-full h-full block select-none pointer-events-none"
          />
        </motion.div>
      </div>

      {/* Dual Opposite Infinite Poster Ribbons + Scroll Momentum */}
      <div ref={ribbonsRef} className="space-y-8 sm:space-y-12 md:space-y-14">
        {/* Ribbon 01 (node 949:996): Scrolls Right -> Left infinitely */}
        <div
          data-node-id="949:996"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 3.5%, black 96.5%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 3.5%, black 96.5%, transparent 100%)',
          }}
          className="w-full overflow-hidden py-1"
        >
          <motion.div style={prefersReducedMotion ? undefined : { x: ribbonOneShift }}>
            <div
              className="animate-marquee flex items-stretch gap-5 sm:gap-[31px] pr-5 sm:pr-[31px]"
              style={{ animationDuration: '44s' }}
            >
            {rowOneLoop.map((poster, idx) => (
              <button
                key={`r1-${poster.id}-${idx}`}
                type="button"
                onClick={() => openLightbox(poster.id)}
                onMouseEnter={() => setCursorType('project', 'VIEW // POSTER')}
                onMouseLeave={resetCursor}
                className="group relative w-[220px] sm:w-[270px] md:w-[325px] shrink-0 aspect-[325/388] overflow-hidden bg-[#0a1628] border border-[#ffffff]/10 hover:border-[#ff6d1f]/75 transition-all duration-300 cursor-pointer text-left"
              >
                <img
                  src={poster.src}
                  alt={poster.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 gap-2">
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#ff6d1f] block truncate">
                      {poster.discipline}
                    </span>
                    <span className="font-display font-bold text-sm sm:text-base text-[#ffffff] block truncate">
                      {poster.title}
                    </span>
                  </div>
                  <Expand className="w-4 h-4 text-[#ffffff] shrink-0" />
                </div>
              </button>
            ))}
            </div>
          </motion.div>
        </div>

        {/* Ribbon 02 (node 949:1001): Scrolls Left -> Right infinitely (opposite direction) */}
        <div
          data-node-id="949:1001"
          className="w-full overflow-hidden py-1"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 3.5%, black 96.5%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 3.5%, black 96.5%, transparent 100%)',
          }}
        >
          <motion.div style={prefersReducedMotion ? undefined : { x: ribbonTwoShift }}>
            <div
              className="animate-marquee-ltr flex items-stretch gap-5 sm:gap-[31px] pr-5 sm:pr-[31px]"
              style={{ animationDuration: '52s' }}
            >
            {rowTwoLoop.map((poster, idx) => (
              <button
                key={`r2-${poster.id}-${idx}`}
                type="button"
                onClick={() => openLightbox(poster.id)}
                onMouseEnter={() => setCursorType('project', 'VIEW // POSTER')}
                onMouseLeave={resetCursor}
                className="group relative w-[220px] sm:w-[270px] md:w-[325px] shrink-0 aspect-[325/388] overflow-hidden bg-[#0a1628] border border-[#ffffff]/10 hover:border-[#35a7ff]/75 transition-all duration-300 cursor-pointer text-left"
              >
                <img
                  src={poster.src}
                  alt={poster.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4 gap-2">
                  <div className="min-w-0">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-[#35a7ff] block truncate">
                      {poster.discipline}
                    </span>
                    <span className="font-display font-bold text-sm sm:text-base text-[#ffffff] block truncate">
                      {poster.title}
                    </span>
                  </div>
                  <Expand className="w-4 h-4 text-[#ffffff] shrink-0" />
                </div>
              </button>
            ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Editorial Bottom Navigation & Commission Bar */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-14 lg:px-16 mt-16 sm:mt-24 pt-8 border-t border-[#ffffff]/12 space-y-6">
        <div className="flex items-center justify-between">
          <Link
            to="/projects"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={resetCursor}
            className="group inline-flex items-center gap-2.5 font-mono text-xs text-[#e5e5e5]/75 hover:text-[#ffffff] uppercase tracking-[0.16em] transition-colors"
          >
            <span className="w-7 h-7 rounded-full border border-[#ffffff]/20 group-hover:border-[#ffffff] flex items-center justify-center transition-colors">
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
            </span>
            <span>BACK TO WORKSPACE</span>
          </Link>

          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#ffffff]/40 hidden sm:inline">
            CLICK ANY POSTER TO INSPECT FULLSCREEN
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#ffffff]/15 divide-y sm:divide-y-0 sm:divide-x divide-[#ffffff]/15 bg-[#000000]/35 backdrop-blur-sm">
          {/* Tile 01: Tech Stuff */}
          <Link
            to="/projects/technology"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={resetCursor}
            className="group relative flex items-center justify-between gap-4 p-6 sm:p-8 overflow-hidden transition-colors hover:bg-[#35a7ff]/[0.08]"
          >
            <div className="relative z-10 min-w-0">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#35a7ff] block mb-1.5">
                01 // NEXT ARCHIVE
              </span>
              <span className="font-big-shoulders font-bold text-2xl sm:text-4xl tracking-tight text-[#ffffff] group-hover:text-[#35a7ff] transition-colors block leading-none">
                EXPLORE TECH STUFF
              </span>
            </div>

            <span className="relative z-10 w-11 h-11 rounded-full border border-[#35a7ff]/45 text-[#35a7ff] group-hover:bg-[#35a7ff] group-hover:text-[#000000] group-hover:border-[#35a7ff] flex items-center justify-center shrink-0 transition-all duration-300">
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>

          {/* Tile 02: Commission Design */}
          <Link
            to="/connect"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={resetCursor}
            className="group relative flex items-center justify-between gap-4 p-6 sm:p-8 overflow-hidden transition-colors hover:bg-[#ff6d1f]"
          >
            <div className="relative z-10 min-w-0">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#ff6d1f] group-hover:text-[#000000]/75 block mb-1.5 transition-colors">
                02 // START A BRIEF
              </span>
              <span className="font-big-shoulders font-bold text-2xl sm:text-4xl tracking-tight text-[#ffffff] group-hover:text-[#000000] transition-colors block leading-none">
                COMMISSION DESIGN
              </span>
            </div>

            <span className="relative z-10 w-11 h-11 rounded-full bg-[#ff6d1f] text-[#000000] group-hover:bg-[#000000] group-hover:text-[#ff6d1f] flex items-center justify-center shrink-0 transition-all duration-300">
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </Link>
        </div>
      </div>

      {/* Fullscreen Poster Inspection Lightbox */}
      <AnimatePresence>
        {activePoster && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 bg-[#000000]/92 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-between gap-4 max-w-6xl mx-auto w-full"
            >
              <div>
                <span className="font-mono text-[10px] sm:text-xs uppercase tracking-widest text-[#ff6d1f] block">
                  {activePoster.discipline} · {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(ALL_POSTERS.length).padStart(2, '0')}
                </span>
                <h2 className="font-display font-bold text-lg sm:text-2xl text-[#ffffff]">
                  {activePoster.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close artwork preview"
                className="w-10 h-10 rounded-full border border-[#ffffff]/25 hover:border-[#ff6d1f] hover:bg-[#ff6d1f] hover:text-[#000000] text-[#ffffff] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Centered Poster View */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + ALL_POSTERS.length) % ALL_POSTERS.length)
                }
                aria-label="Previous poster"
                className="hidden sm:flex w-11 h-11 rounded-full border border-[#ffffff]/20 bg-[#000000]/60 hover:border-[#ffffff] text-[#ffffff] items-center justify-center mr-4 transition-colors cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <motion.img
                key={activePoster.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                src={activePoster.src}
                alt={activePoster.title}
                className="max-h-[76vh] max-w-full w-auto object-contain border border-[#ffffff]/15 shadow-2xl"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % ALL_POSTERS.length)}
                aria-label="Next poster"
                className="hidden sm:flex w-11 h-11 rounded-full border border-[#ffffff]/20 bg-[#000000]/60 hover:border-[#ffffff] text-[#ffffff] items-center justify-center ml-4 transition-colors cursor-pointer shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-4 sm:hidden"
            >
              <button
                type="button"
                onClick={() =>
                  setSelectedIndex((selectedIndex - 1 + ALL_POSTERS.length) % ALL_POSTERS.length)
                }
                className="px-4 py-2 rounded-full border border-[#ffffff]/20 text-xs font-mono uppercase text-[#ffffff]"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => setSelectedIndex((selectedIndex + 1) % ALL_POSTERS.length)}
                className="px-4 py-2 rounded-full border border-[#ffffff]/20 text-xs font-mono uppercase text-[#ffffff]"
              >
                Next
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

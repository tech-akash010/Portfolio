import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useCursor } from '../../components/CustomCursor/CursorContext';

const POSTERS = [
  {
    src: '/figma-assets/poster-lewis.png',
    fallback: '/posters/poster-lab.png',
    alt: 'Lewis Hamilton Poster',
    title: 'Lewis 4.0',
    tag: 'Kinetic Motorsport',
  },
  {
    src: '/figma-assets/poster-art.png',
    fallback: '/posters/swiss-grid-74.png',
    alt: 'The Art of Not Giving a Shit Poster',
    title: 'Art of Not Giving a Shit',
    tag: 'Editorial Print',
  },
  {
    src: '/figma-assets/poster-heist.png',
    fallback: '/posters/bauhaus-form.png',
    alt: 'Money Heist Poster',
    title: 'Money Heist Coloured',
    tag: 'Narrative Study',
  },
  {
    src: '/figma-assets/poster-virat.png',
    fallback: '/posters/poster-lab.png',
    alt: 'Virat Kohli Legend Poster',
    title: 'Virat Kohli — 18',
    tag: 'Sports Iconography',
  },
  {
    src: 'https://raw.githubusercontent.com/tech-akash010/portfolio-assets/main/BMW%20poster.png',
    fallback: '/posters/swiss-grid-74.png',
    alt: 'BMW M Motorsport Poster',
    title: 'BMW Motorsport',
    tag: 'Automotive Monograph',
  },
];

export const DesignsShowcase: React.FC = () => {
  const { setCursorType, resetCursor } = useCursor();
  const loopPosters = [...POSTERS, ...POSTERS];

  return (
    <section
      id="designs"
      className="scroll-mt-24 relative w-full pt-8 sm:pt-12 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Full-Bleed Infinite Scroll Poster Strip (Right-to-Left, pauses on hover) */}
      <div
        className="w-full overflow-hidden py-2"
        style={{
          maskImage:
            'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
          WebkitMaskImage:
            'linear-gradient(to right, transparent 0%, black 4%, black 96%, transparent 100%)',
        }}
      >
        <div
          className="animate-marquee flex items-stretch gap-4 sm:gap-5 pr-4 sm:pr-5 will-change-transform"
          style={{ animationDuration: '34s' }}
        >
          {loopPosters.map((poster, idx) => (
            <Link
              key={`${poster.title}-${idx}`}
              to="/projects/design"
              onMouseEnter={() => setCursorType('project', 'VIEW // DESIGN')}
              onMouseLeave={resetCursor}
              className="group relative w-[230px] sm:w-[270px] md:w-[302px] shrink-0 aspect-[302/378] overflow-hidden bg-[#151515] border border-[#ffffff]/10 hover:border-[#fca311]/70 transition-all duration-300 hover:-translate-y-1.5 block"
            >
              <img
                src={poster.src}
                alt={poster.alt}
                loading="lazy"
                decoding="async"
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src !== window.location.origin + poster.fallback) {
                    img.src = poster.fallback;
                  }
                }}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
              />

              {/* Editorial Caption Overlay on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-[#000000]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-[#fca311] block mb-0.5">
                  {poster.tag}
                </span>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-sm sm:text-base text-[#ffffff] truncate">
                    {poster.title}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#fca311] shrink-0" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Label Row: DESIGNS Custom Wordmark + Long Right Arrow (Still) */}
      <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-10 md:px-14 lg:px-16">
        <div className="mt-8 sm:mt-12 flex items-center justify-between gap-4 border-b border-[#ffffff]/10 pb-8 sm:pb-10">
          {/* Stylized DESIGNS Typography from Figma SVG Parts */}
          <Link
            to="/projects/design"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={resetCursor}
            aria-label="Explore Designs"
            className="relative w-[232px] h-[102px] origin-left scale-[0.72] sm:scale-[0.88] md:scale-100 shrink-0 block"
          >
            <img
              src="/figma-assets/l-d.svg"
              alt="D"
              width={34}
              height={102}
              className="absolute left-0 top-0 w-[34px] h-[102px]"
            />
            <img
              src="/figma-assets/l-e.svg"
              alt="E"
              width={59}
              height={102}
              className="absolute left-[40px] top-0 w-[59px] h-[102px]"
            />
            <img
              src="/figma-assets/l-s.svg"
              alt="S"
              width={31}
              height={89}
              className="absolute left-[73px] top-0 w-[31px] h-[89px]"
            />
            <img
              src="/figma-assets/l-i.svg"
              alt="I"
              width={8}
              height={102}
              className="absolute left-[113px] top-0 w-[8px] h-[102px]"
            />
            <img
              src="/figma-assets/l-g.svg"
              alt="G"
              width={30}
              height={100}
              className="absolute left-[127px] top-0 w-[30px] h-[100px]"
            />
            <img
              src="/figma-assets/l-n.svg"
              alt="N"
              width={34}
              height={102}
              className="absolute left-[162px] top-0 w-[34px] h-[102px]"
            />
            <img
              src="/figma-assets/l-s1.svg"
              alt="S"
              width={31}
              height={102}
              className="absolute left-[201px] top-0 w-[31px] h-[102px]"
            />
          </Link>

          {/* Long Sleek Right Arrow */}
          <Link
            to="/projects/design"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={resetCursor}
            aria-label="Open Design Dossier"
            className="inline-flex items-center gap-4 py-3 min-h-[44px] shrink-0"
          >
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[#e5e5e5]/55 hover:text-[#fca311] transition-colors">
              OPEN DOSSIER
            </span>
            <img
              src="/figma-assets/arrow-long.svg"
              alt="View Designs"
              width={93}
              height={15}
              className="w-[72px] sm:w-[93px] h-auto"
            />
          </Link>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { useCursor } from '../../components/CustomCursor/CursorContext';
import { ArrowUpRight } from 'lucide-react';

interface TechShowcaseSlide {
  slug: string;
  title: string;
  subcategory: string;
  src: string;
  nodeId: string;
}

const TECH_SHOWCASE_SLIDES: TechShowcaseSlide[] = [
  {
    slug: 'structo',
    title: 'Structo',
    subcategory: 'AI & Education',
    src: '/figma-assets/tech-structo.png',
    nodeId: '933:524',
  },
  {
    slug: 'concept-mirror',
    title: 'Concept Mirror',
    subcategory: 'AI Applications',
    src: '/figma-assets/tech-concept-mirror.png',
    nodeId: '933:528',
  },
  {
    slug: 'rayofroads',
    title: 'RayOfRoads',
    subcategory: 'Travel & Storytelling',
    src: '/figma-assets/tech-rayofroads.png',
    nodeId: '933:526',
  },
  {
    slug: 'flashcards',
    title: 'Flashcards',
    subcategory: 'Productivity Systems',
    src: '/figma-assets/tech-flashcards.png',
    nodeId: '933:530',
  },
];

export const TechStuffShowcase: React.FC = () => {
  const { setCursorType, resetCursor } = useCursor();
  const loopSlides = [...TECH_SHOWCASE_SLIDES, ...TECH_SHOWCASE_SLIDES];

  return (
    <section
      id="selected-work"
      data-node-id="932:89"
      className="scroll-mt-24 relative w-full pt-10 sm:pt-14 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Full-Bleed Infinite Scroll Landscape Screenshot Ribbon (Left-to-Right, Figma 932:89) */}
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
          className="animate-marquee-ltr flex items-center gap-5 sm:gap-[31px] pr-5 sm:pr-[31px] will-change-transform"
          style={{ animationDuration: '38s' }}
        >
          {loopSlides.map((slide, idx) => (
            <Link
              key={`${slide.slug}-${idx}`}
              data-node-id={slide.nodeId}
              to={`/projects/technology/${slide.slug}`}
              onMouseEnter={() => setCursorType('project', 'OPEN // TECH')}
              onMouseLeave={resetCursor}
              className="group relative w-[290px] sm:w-[390px] md:w-[466px] shrink-0 aspect-[466/333] border border-solid border-[#fcfcfc] bg-[#0b0f17] overflow-hidden block transition-colors duration-300 hover:border-[#fca311]"
            >
              <img
                src={slide.src}
                alt={slide.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Subtle Hover Caption Bar (solid dark backing, zero gradients) */}
              <div className="absolute inset-x-0 bottom-0 px-4 py-3 bg-[#000000]/85 border-t border-[#ffffff]/15 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#35a7ff] block">
                    {slide.subcategory}
                  </span>
                  <span className="font-display font-bold text-base sm:text-lg text-[#ffffff] truncate block">
                    {slide.title}
                  </span>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#fca311] shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Label Row: TECH STUFF Custom Wordmark + Long Right Arrow (Still) */}
      <div className="max-w-[1440px] mx-auto w-full px-5 sm:px-10 md:px-14 lg:px-16">
        <div className="mt-8 sm:mt-12 flex items-center justify-between gap-4">
          {/* Stylized TECH STUFF Typography from Figma SVG Parts */}
          <Link
            to="/projects/technology"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={resetCursor}
            aria-label="Explore Tech Stuff"
            className="relative w-[313px] h-[117px] origin-left scale-[0.7] sm:scale-[0.88] md:scale-100 shrink-0 block"
          >
            <img
              src="/figma-assets/l-t1.svg"
              alt="T"
              width={64}
              height={100}
              className="absolute left-0 top-[17px] w-[64px] h-[100px]"
            />
            <img
              src="/figma-assets/l-e1.svg"
              alt="E"
              width={30}
              height={88}
              className="absolute left-[31.5px] top-[29px] w-[29.5px] h-[88px]"
            />
            <img
              src="/figma-assets/l-c.svg"
              alt="C"
              width={27}
              height={88}
              className="absolute left-[68px] top-[29px] w-[27px] h-[88px]"
            />
            <img
              src="/figma-assets/l-h.svg"
              alt="H"
              width={27}
              height={100}
              className="absolute left-[99px] top-[17px] w-[27px] h-[100px]"
            />
            <img
              src="/figma-assets/l-s2.svg"
              alt="S"
              width={40}
              height={101}
              className="absolute left-[147px] top-[16.35px] w-[40px] h-[101px]"
            />
            <img
              src="/figma-assets/l-t2.svg"
              alt="T"
              width={101}
              height={116}
              className="absolute left-[149.5px] top-0 w-[101px] h-[116.35px]"
            />
            <img
              src="/figma-assets/l-u.svg"
              alt="U"
              width={28}
              height={100}
              className="absolute left-[222px] top-[16.35px] w-[28px] h-[100px]"
            />
            <img
              src="/figma-assets/l-f.svg"
              alt="F"
              width={24}
              height={116}
              className="absolute left-[258px] top-[0.35px] w-[24px] h-[116px]"
            />
            <img
              src="/figma-assets/l-f.svg"
              alt="F"
              width={24}
              height={116}
              className="absolute left-[289px] top-[0.35px] w-[24px] h-[116px]"
            />
          </Link>

          {/* Long Sleek Right Arrow */}
          <Link
            to="/projects/technology"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={resetCursor}
            aria-label="Open Technology Projects"
            className="inline-flex items-center gap-4 py-3 min-h-[44px] shrink-0"
          >
            <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[#e5e5e5]/55 hover:text-[#35a7ff] transition-colors">
              VIEW SYSTEMS
            </span>
            <img
              src="/figma-assets/arrow-long.svg"
              alt="View Tech Stuff"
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

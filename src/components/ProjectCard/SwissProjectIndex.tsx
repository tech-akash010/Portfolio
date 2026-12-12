import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { DesignProject, TechProject } from '../../types/project';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { useCursor } from '../CustomCursor/CursorContext';

const GithubMiniIcon: React.FC<{ className?: string }> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg
    className={className}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface SwissProjectIndexProps {
  projects: (DesignProject | TechProject)[];
  variant?: 'midnight' | 'lapis' | 'editorial' | 'ocean';
  showCategoryTag?: boolean;
  limit?: number;
  className?: string;
}

export const SwissProjectIndex: React.FC<SwissProjectIndexProps> = ({
  projects,
  variant = 'midnight',
  showCategoryTag = true,
  limit,
  className = '',
}) => {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const { setCursorType, resetCursor } = useCursor();

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouchDevice(true);
    }
  }, []);

  const displayedProjects = limit ? projects.slice(0, limit) : projects;

  const isEditorial = variant === 'editorial';
  const borderColor = isEditorial ? 'border-[#000000]/15' : 'border-[#ffffff]/12';
  const textPrimary = isEditorial ? 'text-[#000000]' : 'text-[#ffffff]';
  const textMuted = isEditorial ? 'text-[#000000]/60' : 'text-[#e5e5e5]/65';
  const rowHoverBg = isEditorial ? 'hover:bg-[#000000]/[0.03]' : 'hover:bg-[#ffffff]/[0.03]';

  return (
    <div className={`relative w-full ${className}`}>
      {/* Unboxed Clean Swiss Index Ledger Rows */}
      <div className={`divide-y ${borderColor} border-b ${borderColor}`}>
        {displayedProjects.map((project, idx) => {
          const isTech = project.category === 'technology';
          const projectUrl = isTech
            ? `/projects/technology/${project.slug}`
            : `/projects/design/${project.slug}`;

          const techProj = isTech ? (project as TechProject) : null;
          const designProj = !isTech ? (project as DesignProject) : null;

          const isHovered = hoveredSlug === project.slug;

          const stackPreview = techProj
            ? techProj.techStack.slice(0, 3)
            : designProj?.toolsUsed?.slice(0, 3) ?? [];

          return (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => {
                if (!isTouchDevice) setHoveredSlug(project.slug);
              }}
              onMouseLeave={() => {
                if (!isTouchDevice) {
                  setHoveredSlug(null);
                  resetCursor();
                }
              }}
              className={`group relative transition-colors duration-250 ${rowHoverBg}`}
            >
              {/* Left animated accent bar on hover */}
              <span
                className={`absolute left-0 top-3 bottom-3 w-[2px] rounded-full bg-[#fca311] origin-center transition-transform duration-300 ${
                  isHovered ? 'scale-y-100' : 'scale-y-0'
                }`}
              />

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center py-6 sm:py-7 px-3 sm:px-5">
                {/* Left Column: Index Number, Title, Tagline */}
                <Link
                  to={projectUrl}
                  onMouseEnter={() => {
                    if (!isTouchDevice) setCursorType('project', 'OPEN // VIEW');
                  }}
                  onMouseLeave={resetCursor}
                  className="md:col-span-6 flex items-baseline gap-4 sm:gap-6 min-w-0 focus:outline-none cursor-pointer"
                >
                  <span
                    className={`font-mono text-xs sm:text-sm font-semibold shrink-0 tabular-nums transition-colors ${
                      isHovered ? 'text-[#fca311]' : 'text-[#e5e5e5]/45'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={`font-display text-2xl sm:text-[28px] font-bold tracking-tight transition-transform duration-300 truncate ${
                        isHovered ? 'text-[#fca311] translate-x-1.5' : textPrimary
                      }`}
                    >
                      {project.title}
                    </h3>
                    <p
                      className={`font-body text-xs sm:text-sm ${textMuted} line-clamp-1 mt-1 max-w-xl`}
                    >
                      {project.tagline || project.description}
                    </p>
                  </div>
                </Link>

                {/* Center Column: Clean Typographic Discipline, Year & Inline Stack */}
                <Link
                  to={projectUrl}
                  onMouseEnter={() => {
                    if (!isTouchDevice) setCursorType('project', 'OPEN // VIEW');
                  }}
                  onMouseLeave={resetCursor}
                  className="md:col-span-4 flex flex-col gap-1.5 pl-8 md:pl-0 cursor-pointer"
                >
                  {showCategoryTag && (
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                      <span className="text-[#35a7ff] uppercase tracking-wider font-semibold">
                        {isTech ? techProj?.subcategory : designProj?.subcategory}
                      </span>
                      <span className={isEditorial ? 'text-[#000000]/25' : 'text-[#ffffff]/25'}>
                        ·
                      </span>
                      <span className={textMuted}>{project.year}</span>
                    </div>
                  )}

                  {stackPreview.length > 0 && (
                    <div className={`flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-xs ${textMuted}`}>
                      {stackPreview.map((item, sIdx) => (
                        <React.Fragment key={item}>
                          <span>{item}</span>
                          {sIdx < stackPreview.length - 1 && (
                            <span className="text-[#ffffff]/25">•</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  )}
                </Link>

                {/* Right Column: Action Controls */}
                <div className="md:col-span-2 flex items-center justify-end gap-2 pl-8 md:pl-0">
                  {techProj?.githubUrl && (
                    <a
                      href={techProj.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="View Source on GitHub"
                      aria-label={`View ${project.title} source on GitHub`}
                      onMouseEnter={() => {
                        if (!isTouchDevice) setCursorType('external');
                      }}
                      onMouseLeave={resetCursor}
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                        isEditorial
                          ? 'border-[#000000]/15 text-[#000000]/70 hover:border-[#fca311] hover:text-[#fca311]'
                          : 'border-[#ffffff]/15 text-[#e5e5e5]/75 hover:border-[#fca311] hover:text-[#fca311]'
                      }`}
                    >
                      <GithubMiniIcon className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {techProj?.liveUrl && (
                    <a
                      href={techProj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Open Live Deployment"
                      aria-label={`Open ${project.title} live deployment`}
                      onMouseEnter={() => {
                        if (!isTouchDevice) setCursorType('external');
                      }}
                      onMouseLeave={resetCursor}
                      className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                        isEditorial
                          ? 'border-[#000000]/15 text-[#000000]/70 hover:border-[#fca311] hover:text-[#fca311]'
                          : 'border-[#ffffff]/15 text-[#e5e5e5]/75 hover:border-[#fca311] hover:text-[#fca311]'
                      }`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <Link
                    to={projectUrl}
                    aria-label={`Open ${project.title} case study`}
                    onMouseEnter={() => {
                      if (!isTouchDevice) setCursorType('project', 'OPEN // VIEW');
                    }}
                    onMouseLeave={resetCursor}
                    className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center border transition-all duration-300 shrink-0 ${
                      isHovered
                        ? 'bg-[#fca311] text-[#000000] border-[#fca311]'
                        : isEditorial
                        ? 'border-[#000000]/20 text-[#000000]'
                        : 'border-[#ffffff]/20 text-[#ffffff]'
                    }`}
                  >
                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isHovered ? 'translate-x-0.5 -translate-y-0.5' : ''
                      }`}
                    />
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

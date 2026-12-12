import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { blogPosts } from '../../data/blogsData';
import { BlogPost } from '../../types/blog';
import { useCursor } from '../../components/CustomCursor/CursorContext';
import {
  Share2,
  Check,
  Copy,
  ChevronLeft,
  ChevronRight,
  ArrowLeft,
  ArrowUpRight,
  ArrowUp,
  Search,
  X,
  Clock,
  BookOpen,
} from 'lucide-react';

// Exact letter coordinates normalized to the 303.449 x 110 NEWS ROOM lockup box from Figma (node 964:156)
const NEWSROOM_WORDMARK_LETTERS = [
  {
    id: '964:179',
    alt: 'N',
    src: '/figma-assets/newsroom-n.svg',
    width: 31,
    height: 110,
    style: { left: '0%', top: '0%', width: '10.000%', height: '100%' },
  },
  {
    id: '964:181',
    alt: 'E',
    src: '/figma-assets/newsroom-e.svg',
    width: 23,
    height: 110,
    style: { left: '12.500%', top: '0%', width: '7.500%', height: '100%' },
  },
  {
    id: '964:183',
    alt: 'W',
    src: '/figma-assets/newsroom-w.svg',
    width: 81,
    height: 110,
    style: { left: '21.460%', top: '0%', width: '26.667%', height: '100%' },
  },
  {
    id: '964:185',
    alt: 'S',
    src: '/figma-assets/newsroom-s.svg',
    width: 28,
    height: 92,
    style: { left: '38.544%', top: '16.664%', width: '8.958%', height: '83.334%' },
  },
  {
    id: '964:187',
    alt: 'R',
    src: '/figma-assets/newsroom-r.svg',
    width: 28,
    height: 110,
    style: { left: '55.209%', top: '0%', width: '8.958%', height: '100%' },
  },
  {
    id: '964:189',
    alt: 'O',
    src: '/figma-assets/newsroom-o.svg',
    width: 28,
    height: 92,
    style: { left: '65.418%', top: '16.664%', width: '8.958%', height: '83.334%' },
  },
  {
    id: '964:190',
    alt: 'O',
    src: '/figma-assets/newsroom-o.svg',
    width: 28,
    height: 92,
    style: { left: '75.627%', top: '16.664%', width: '8.958%', height: '83.334%' },
  },
  {
    id: '964:193',
    alt: 'M',
    src: '/figma-assets/newsroom-m.svg',
    width: 43,
    height: 110,
    style: { left: '85.833%', top: '0%', width: '14.167%', height: '100%' },
  },
];

const estimateWordCount = (post: BlogPost): number => {
  return post.sections.reduce((total, section) => {
    const textWords = section.text ? section.text.trim().split(/\s+/).length : 0;
    const itemWords = section.items
      ? section.items.reduce((sum, item) => sum + item.trim().split(/\s+/).length, 0)
      : 0;
    return total + textWords + itemWords;
  }, 0);
};

export const BlogsPage: React.FC = () => {
  const { setCursorType, resetCursor } = useCursor();
  const [searchParams, setSearchParams] = useSearchParams();

  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedCodeIdx, setCopiedCodeIdx] = useState<number | null>(null);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [readingProgress, setReadingProgress] = useState<number>(0);
  const [showFloatingDock, setShowFloatingDock] = useState<boolean>(false);
  const [readPosts, setReadPosts] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('ak_read_posts');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const markAsRead = (id: string) => {
    setReadPosts((prev) => {
      if (prev.includes(id)) return prev;
      const updated = [...prev, id];
      try {
        localStorage.setItem('ak_read_posts', JSON.stringify(updated));
      } catch {
        // Ignore storage errors
      }
      return updated;
    });
  };

  // Sync active post with URL search params (?post=slug)
  useEffect(() => {
    const postSlug = searchParams.get('post');
    if (postSlug) {
      const match = blogPosts.find((p) => p.slug === postSlug);
      if (match) {
        setActivePost(match);
        markAsRead(match.id);
        window.scrollTo({ top: 0, behavior: 'instant' });
      } else {
        setActivePost(null);
      }
    } else {
      setActivePost(null);
    }
  }, [searchParams]);

  const openPost = (post: BlogPost) => {
    setActivePost(post);
    markAsRead(post.id);
    setSearchParams({ post: post.slug });
    setReadingProgress(0);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const closePost = () => {
    setActivePost(null);
    setSearchParams({});
    setReadingProgress(0);
    setShowFloatingDock(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Available categories present in blogPosts
  const availableCategories = useMemo(() => {
    const unique = Array.from(new Set(blogPosts.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  // Filtered posts based on category & search query
  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesCat = selectedCategory === 'All' || post.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [selectedCategory, searchQuery]);

  const currentIndex = activePost ? blogPosts.findIndex((p) => p.id === activePost.id) : -1;
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost = currentIndex >= 0 && currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const goToPrev = () => {
    if (prevPost) openPost(prevPost);
  };

  const goToNext = () => {
    if (nextPost) openPost(nextPost);
  };

  // Keyboard navigation when viewing an article
  useEffect(() => {
    if (!activePost) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePost();
      } else if (e.key === 'ArrowLeft' && prevPost) {
        goToPrev();
      } else if (e.key === 'ArrowRight' && nextPost) {
        goToNext();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePost, prevPost, nextPost]);

  // Track window scroll progress + dock visibility when reading an article
  useEffect(() => {
    if (!activePost) return;
    const handleWindowScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable > 0) {
        setReadingProgress(Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)));
      }
      setShowFloatingDock(window.scrollY > 240);
    };
    handleWindowScroll();
    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleWindowScroll);
  }, [activePost]);

  const handleCopyLink = () => {
    if (!activePost) return;
    const url = `${window.location.origin}/blog?post=${activePost.slug}`;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleCopyCode = (code: string, idx: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeIdx(idx);
    setTimeout(() => setCopiedCodeIdx(null), 2000);
  };

  const activeHeadings = useMemo(() => {
    if (!activePost) return [];
    return activePost.sections
      .map((sec, idx) => ({ sec, idx }))
      .filter(({ sec }) => sec.type === 'heading' && sec.text);
  }, [activePost]);

  const activeWordCount = useMemo(() => {
    return activePost ? estimateWordCount(activePost) : 0;
  }, [activePost]);

  return (
    <section
      data-node-id={activePost ? '966:202' : '964:156'}
      className="relative min-h-screen w-full text-[#ffffff] overflow-x-clip"
    >
      <AnimatePresence mode="wait">
        {!activePost ? (
          /* NEWSROOM INDEX VIEW */
          <motion.div
            key="newsroom-index"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="w-full pt-32 sm:pt-36 md:pt-[152px] pb-24 sm:pb-32"
          >
            {/* Centered Custom Vector Wordmark: NEWS ROOM */}
            <div className="flex flex-col items-center text-center px-5 sm:px-10 md:px-14 lg:px-16 mb-12 sm:mb-16">
              <h1 className="sr-only">Newsroom</h1>
              <div
                aria-hidden="true"
                className="relative w-[220px] sm:w-[270px] md:w-[303.45px] aspect-[303.45/110] select-none"
              >
                {NEWSROOM_WORDMARK_LETTERS.map((letter, idx) => (
                  <motion.div
                    key={letter.id}
                    data-node-id={letter.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: idx * 0.035, ease: [0.16, 1, 0.3, 1] }}
                    style={letter.style}
                    className="absolute"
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
              </div>
            </div>

            {/* Full-Bleed Category Filter & Search Control Strip */}
            <div className="w-full border-y border-[#ffffff]/12 px-5 sm:px-10 md:px-14 lg:px-16 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {availableCategories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      onMouseEnter={() => setCursorType('hover')}
                      onMouseLeave={resetCursor}
                      className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#fca311] text-[#000000] font-bold'
                          : 'border border-[#ffffff]/15 text-[#e5e5e5]/75 hover:border-[#ffffff]/40 hover:text-[#ffffff]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Search Input */}
              <div className="relative w-full md:w-64">
                <Search className="w-3.5 h-3.5 text-[#e5e5e5]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter articles..."
                  aria-label="Filter articles"
                  className="w-full bg-[#0c1118] border border-[#ffffff]/15 focus:border-[#35a7ff] rounded-full pl-9 pr-8 py-1.5 text-xs text-[#ffffff] placeholder:text-[#e5e5e5]/40 focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#e5e5e5]/50 hover:text-[#ffffff] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Edge-to-Edge Article List */}
            {filteredPosts.length > 0 ? (
              <div className="w-full divide-y divide-[#ffffff]/12 border-b border-[#ffffff]/12">
                {filteredPosts.map((post, idx) => {
                  const isRead = readPosts.includes(post.id);
                  return (
                    <motion.article
                      key={post.id}
                      role="button"
                      tabIndex={0}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.06 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      onClick={() => openPost(post)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openPost(post);
                        }
                      }}
                      onMouseEnter={() => setCursorType('hover')}
                      onMouseLeave={resetCursor}
                      className="group w-full py-8 sm:py-10 px-5 sm:px-10 md:px-14 lg:px-16 hover:bg-[#ffffff]/[0.025] transition-colors duration-300 grid grid-cols-1 lg:grid-cols-[minmax(360px,510px)_1fr] gap-6 sm:gap-8 lg:gap-12 items-stretch cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-[#fca311]"
                    >
                      {/* Left Cover Image (510 x 305 aspect, 14px radius) */}
                      <div
                        data-node-id="965:194"
                        className="w-full aspect-[510/305] rounded-[14px] overflow-hidden bg-[#0b0e14] border border-[#ffffff]/12 group-hover:border-[#fca311]/55 transition-colors duration-300"
                      >
                        <img
                          src={post.coverImage}
                          alt={post.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* Right Editorial Metadata + Title + Excerpt + Action Row */}
                      <div
                        data-node-id="966:224"
                        className="min-w-0 flex flex-col justify-between py-1 gap-5"
                      >
                        <div className="space-y-3.5">
                          {/* Metadata Strip */}
                          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
                            <span className="text-[#fca311] font-bold">
                              {post.number}
                            </span>
                            <span className="text-[#ffffff]/25">/</span>
                            <span className="text-[#35a7ff] font-medium">
                              {post.category}
                            </span>
                            <span className="text-[#ffffff]/25">•</span>
                            <span className="text-[#e5e5e5]/55">
                              {post.publishedAt}
                            </span>
                            <span className="text-[#ffffff]/25">•</span>
                            <span className="inline-flex items-center gap-1 text-[#e5e5e5]/55">
                              <Clock className="w-3 h-3" />
                              {post.readTime}
                            </span>
                            {isRead && (
                              <span className="ml-auto inline-flex items-center gap-1 text-[10px] text-[#4ad66d] border border-[#4ad66d]/35 px-2 py-0.5 rounded-full">
                                <Check className="w-2.5 h-2.5" />
                                Read
                              </span>
                            )}
                          </div>

                          {/* Clean Font-Display Title */}
                          <h2 className="font-display font-bold text-2xl sm:text-3xl lg:text-[32px] xl:text-[34px] leading-[1.18] tracking-tight text-[#ffffff] group-hover:text-[#fca311] transition-colors">
                            {post.title}
                          </h2>

                          {/* Excerpt */}
                          <p className="font-body text-sm sm:text-base text-[#e5e5e5]/70 leading-relaxed line-clamp-2 max-w-4xl">
                            {post.excerpt}
                          </p>
                        </div>

                        {/* Bottom Tags + Read Action */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#ffffff]/10">
                          <div className="flex flex-wrap items-center gap-2">
                            {post.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-0.5 rounded-full border border-[#ffffff]/12 font-mono text-[10px] uppercase tracking-wider text-[#e5e5e5]/60"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider font-semibold text-[#ffffff]/80 group-hover:text-[#fca311] transition-colors">
                            <span>Read Essay</span>
                            <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            ) : (
              <div className="py-16 text-center space-y-4 border-b border-[#ffffff]/12">
                <p className="font-body text-base text-[#e5e5e5]/65">
                  No articles match your current filter.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-4 py-2 rounded-full border border-[#ffffff]/20 font-mono text-xs uppercase tracking-wider text-[#ffffff] hover:border-[#fca311] hover:text-[#fca311] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </motion.div>
        ) : (
          /* ARTICLE READING VIEW */
          <motion.div
            key={activePost.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-[1440px] mx-auto px-5 sm:px-10 md:px-14 lg:px-[103px] pt-28 sm:pt-36 lg:pt-[152px] pb-28 sm:pb-36"
          >
            {/* Crisp 2px Reading Progress Hairline */}
            <div className="fixed top-0 left-0 right-0 h-[2px] bg-[#ffffff]/10 z-50 pointer-events-none">
              <div
                className="h-full bg-[#fca311] transition-all duration-75 ease-out"
                style={{ width: `${readingProgress}%` }}
              />
            </div>

            <div className="max-w-[1234px] mx-auto">
              {/* Top Breadcrumb & Controls Row */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#ffffff]/12">
                <button
                  onClick={closePost}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={resetCursor}
                  className="inline-flex items-center gap-2 group font-mono text-xs uppercase tracking-wider text-[#e5e5e5]/80 hover:text-[#fca311] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                  <span>Back to Newsroom</span>
                </button>

                <div className="flex items-center gap-3">
                  <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-wider text-[#e5e5e5]/50">
                    № {activePost.number} · {activePost.category}
                  </span>
                  <button
                    onClick={handleCopyLink}
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={resetCursor}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#ffffff]/20 font-mono text-xs text-[#ffffff] hover:border-[#fca311] hover:text-[#fca311] transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#4ad66d]" />
                        <span>Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Top Header Row: Left Cover Image + Right Editorial Headline Stack */}
              <header className="grid grid-cols-1 lg:grid-cols-[minmax(360px,510px)_1fr] gap-6 sm:gap-8 lg:gap-11 items-center mb-10 sm:mb-12">
                <div
                  data-node-id="966:219"
                  className="w-full aspect-[510/305] rounded-[14px] overflow-hidden bg-[#0b0e14] border border-[#ffffff]/12"
                >
                  <img
                    src={activePost.coverImage}
                    alt={activePost.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center gap-4 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em]">
                    <span className="text-[#35a7ff] font-semibold">{activePost.category}</span>
                    <span className="text-[#ffffff]/25">•</span>
                    <span className="text-[#e5e5e5]/60">{activePost.publishedAt}</span>
                    <span className="text-[#ffffff]/25">•</span>
                    <span className="text-[#e5e5e5]/60">{activePost.readTime}</span>
                    <span className="text-[#ffffff]/25">•</span>
                    <span className="text-[#e5e5e5]/50">~{activeWordCount} words</span>
                  </div>

                  <h1
                    data-node-id="966:220"
                    className="font-display font-bold text-2xl sm:text-3xl lg:text-[38px] xl:text-[42px] leading-[1.14] tracking-tight text-[#ffffff]"
                  >
                    {activePost.title}
                  </h1>

                  {activePost.subtitle && (
                    <p
                      className="italic text-lg sm:text-xl text-[#e5e5e5]/80 leading-relaxed"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {activePost.subtitle}
                    </p>
                  )}

                  {activePost.tags.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {activePost.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full border border-[#ffffff]/15 font-mono text-[10px] uppercase tracking-wider text-[#e5e5e5]/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </header>

              {/* Quick Section Jump Strip (when headings exist) */}
              {activeHeadings.length > 0 && (
                <div className="border-t border-[#ffffff]/12 py-4 mb-8 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#e5e5e5]/50 mr-2">
                    <BookOpen className="w-3.5 h-3.5 text-[#35a7ff]" />
                    Jump to
                  </span>
                  {activeHeadings.map(({ sec, idx }) => (
                    <button
                      key={idx}
                      onClick={() => {
                        const el = document.getElementById(`article-section-${idx}`);
                        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="px-3 py-1 rounded-full bg-[#0d121a] border border-[#ffffff]/12 hover:border-[#35a7ff] font-mono text-[11px] text-[#e5e5e5]/80 hover:text-[#ffffff] transition-colors cursor-pointer"
                    >
                      {sec.text}
                    </button>
                  ))}
                </div>
              )}

              {/* Unboxed Editorial Content Area */}
              <div
                data-node-id="966:221"
                className="w-full border-t border-[#ffffff]/15 pt-10 sm:pt-12"
              >
                <article className="max-w-[70ch] mx-auto space-y-7 font-body text-[17px] sm:text-[19px] leading-[1.82] text-[#e5e5e5]/95 font-normal">
                  {activePost.sections.map((section, idx) => {
                    switch (section.type) {
                      case 'paragraph':
                        return (
                          <p
                            key={idx}
                            className={
                              idx === 0
                                ? 'first-letter:font-display first-letter:text-5xl first-letter:font-black first-letter:text-[#fca311] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none'
                                : undefined
                            }
                          >
                            {section.text}
                          </p>
                        );

                      case 'heading':
                        return (
                          <div
                            key={idx}
                            id={`article-section-${idx}`}
                            className="pt-8 scroll-mt-28"
                          >
                            <span className="block w-10 h-[2px] bg-[#fca311] mb-4" />
                            <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] font-black text-[#ffffff] tracking-tight leading-tight">
                              {section.text}
                            </h2>
                          </div>
                        );

                      case 'quote':
                        return (
                          <blockquote
                            key={idx}
                            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                            className="border-y border-[#ffffff]/20 py-7 my-10 text-center italic text-2xl sm:text-3xl text-[#fca311] leading-snug"
                          >
                            &ldquo;{section.text}&rdquo;
                          </blockquote>
                        );

                      case 'code':
                        return (
                          <div
                            key={idx}
                            className="my-8 rounded-xl bg-[#0b0e14] border border-[#ffffff]/15 p-5 sm:p-6 overflow-x-auto font-mono text-xs sm:text-sm text-[#e5e5e5]"
                          >
                            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#ffffff]/12 text-[10px] uppercase text-[#e5e5e5]/55 tracking-widest font-semibold">
                              <span>{section.language || 'SOURCE CODE'}</span>
                              <button
                                onClick={() => handleCopyCode(section.code || '', idx)}
                                className="flex items-center gap-1.5 text-[#e5e5e5]/75 hover:text-[#fca311] transition-colors cursor-pointer"
                              >
                                {copiedCodeIdx === idx ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 text-[#4ad66d]" />
                                    <span>COPIED</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3.5 h-3.5" />
                                    <span>COPY CODE</span>
                                  </>
                                )}
                              </button>
                            </div>
                            <pre className="overflow-x-auto scrollbar-none leading-relaxed text-[#ffffff]">
                              <code>{section.code}</code>
                            </pre>
                          </div>
                        );

                      case 'callout':
                        return (
                          <div
                            key={idx}
                            className="my-10 border-l-2 border-[#4ad66d] bg-[#0b1118] rounded-r-xl p-6 sm:p-7 space-y-2"
                          >
                            <span className="font-mono text-[10px] font-bold text-[#4ad66d] uppercase tracking-[0.2em] block">
                              KEY TAKEAWAY
                            </span>
                            <p className="font-display text-lg sm:text-xl font-semibold text-[#ffffff] leading-relaxed">
                              {section.text}
                            </p>
                          </div>
                        );

                      case 'list':
                        return (
                          <ul key={idx} className="space-y-3 my-6 pl-6 list-disc marker:text-[#fca311]">
                            {section.items?.map((item, itemIdx) => (
                              <li key={itemIdx} className="leading-relaxed">
                                {item}
                              </li>
                            ))}
                          </ul>
                        );

                      default:
                        return null;
                    }
                  })}

                  {/* End-of-Article Actions + Rich Prev/Next Switcher */}
                  <div className="mt-16 pt-8 border-t border-[#ffffff]/15 space-y-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <button
                        onClick={closePost}
                        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#e5e5e5]/75 hover:text-[#fca311] transition-colors cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>All Newsroom Essays</span>
                      </button>

                      <button
                        onClick={handleCopyLink}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#ffffff]/20 font-mono text-xs uppercase tracking-wider text-[#ffffff] hover:border-[#fca311] hover:text-[#fca311] transition-colors cursor-pointer"
                      >
                        {copiedLink ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#4ad66d]" />
                            <span>Copied Link</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="w-3.5 h-3.5" />
                            <span>Share Essay</span>
                          </>
                        )}
                      </button>
                    </div>

                    {(prevPost || nextPost) && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-mono text-xs">
                        {prevPost ? (
                          <button
                            onClick={goToPrev}
                            className="text-left p-4 rounded-xl bg-[#0b1018] border border-[#ffffff]/15 hover:border-[#fca311] transition-colors group flex items-center gap-4 cursor-pointer"
                          >
                            <img
                              src={prevPost.coverImage}
                              alt={prevPost.title}
                              className="w-16 h-12 rounded-lg object-cover shrink-0 border border-[#ffffff]/10"
                            />
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] text-[#fca311] flex items-center gap-1 uppercase tracking-wider mb-1 font-semibold">
                                <ChevronLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                                Previous
                              </span>
                              <span className="font-display font-bold text-sm sm:text-base text-[#ffffff] line-clamp-1 group-hover:text-[#fca311] transition-colors block">
                                {prevPost.title}
                              </span>
                            </div>
                          </button>
                        ) : (
                          <div />
                        )}

                        {nextPost && (
                          <button
                            onClick={goToNext}
                            className="text-right p-4 rounded-xl bg-[#0b1018] border border-[#ffffff]/15 hover:border-[#fca311] transition-colors group flex items-center justify-end gap-4 cursor-pointer"
                          >
                            <div className="min-w-0 flex-1">
                              <span className="text-[10px] text-[#fca311] flex items-center justify-end gap-1 uppercase tracking-wider mb-1 font-semibold">
                                Next
                                <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                              </span>
                              <span className="font-display font-bold text-sm sm:text-base text-[#ffffff] line-clamp-1 group-hover:text-[#fca311] transition-colors block">
                                {nextPost.title}
                              </span>
                            </div>
                            <img
                              src={nextPost.coverImage}
                              alt={nextPost.title}
                              className="w-16 h-12 rounded-lg object-cover shrink-0 border border-[#ffffff]/10"
                            />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              </div>
            </div>

            {/* Solid Floating Bottom Reading Dock (Zero gradients) */}
            <AnimatePresence>
              {showFloatingDock && (
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 18 }}
                  transition={{ duration: 0.2 }}
                  className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center gap-2 px-3 py-2 rounded-full bg-[#0b1018] border border-[#ffffff]/20 shadow-2xl"
                >
                  <button
                    onClick={closePost}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-[#ffffff]/10 font-mono text-[11px] uppercase tracking-wider text-[#e5e5e5] hover:text-[#fca311] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Newsroom</span>
                  </button>

                  <span className="h-4 w-px bg-[#ffffff]/15" />

                  <span className="px-2 font-mono text-[11px] text-[#fca311] font-semibold tabular-nums">
                    {Math.round(readingProgress)}%
                  </span>

                  <span className="h-4 w-px bg-[#ffffff]/15" />

                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full hover:bg-[#ffffff]/10 font-mono text-[11px] uppercase tracking-wider text-[#e5e5e5] hover:text-[#ffffff] transition-colors cursor-pointer"
                  >
                    {copiedLink ? (
                      <Check className="w-3.5 h-3.5 text-[#4ad66d]" />
                    ) : (
                      <Share2 className="w-3.5 h-3.5" />
                    )}
                    <span className="hidden sm:inline">{copiedLink ? 'Copied' : 'Share'}</span>
                  </button>

                  <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    aria-label="Scroll to top"
                    className="p-1.5 rounded-full bg-[#ffffff]/10 hover:bg-[#fca311] text-[#ffffff] hover:text-[#000000] transition-colors cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

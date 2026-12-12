import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { useCursor } from '../CustomCursor/CursorContext';
import { ArrowUpRight, Copy, Check, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const { setCursorType, resetCursor } = useCursor();
  const location = useLocation();

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  // Handle ESC key to close overlay
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Lock body scroll when overlay is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  const copyEmail = () => {
    navigator.clipboard.writeText('contact@akashkundu.dev');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const navLinks = [
    { number: '01', name: 'HOME', path: '/', label: 'Overview & Selected Work' },
    { number: '02', name: 'WORKS', path: '/projects', label: 'Index & Case Studies' },
    { number: '03', name: 'BLOGS', path: '/blog', label: 'Essays, Systems & Engineering Dispatches' },
    { number: '04', name: 'ABOUT', path: '/about', label: 'Monograph & Tech Capabilities' },
    { number: '05', name: 'CONNECT', path: '/connect', label: 'Direct Inquiries & Transmissions' },
  ];

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/tech-akash010', handle: '@tech-akash010' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/akashkundu010/', handle: 'in/akashkundu010' },
    { name: 'X / Twitter', url: 'https://x.com/officialak_X', handle: '@officialak_X' },
    { name: 'Instagram', url: 'https://www.instagram.com/0x.akash/', handle: '@0x.akash' },
  ];

  // Theme awareness based on current route
  const getScrolledBg = () => {
    if (location.pathname === '/projects') {
      return 'bg-[#14213d]/90 border-b border-[#35a7ff]/20 backdrop-blur-md';
    }
    if (location.pathname.startsWith('/projects/design')) {
      return 'bg-[#0e2240]/90 border-b border-[#35a7ff]/20 backdrop-blur-md';
    }
    if (location.pathname.startsWith('/projects/technology') || location.pathname.startsWith('/blog')) {
      return 'bg-[#0a2239]/90 border-b border-[#35a7ff]/20 backdrop-blur-md';
    }
    if (location.pathname === '/about') {
      return 'bg-[#072418]/90 border-b border-[#4ad66d]/20 backdrop-blur-md';
    }
    if (location.pathname === '/connect') {
      return 'bg-[#082622]/90 border-b border-[#4ad66d]/20 backdrop-blur-md';
    }
    return 'bg-[#000000]/90 border-b border-[#ffffff]/10 backdrop-blur-md';
  };

  const scrolledBg = getScrolledBg();

  return (
    <>
      {/* Architectural Low-Profile Header Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-in-out px-5 sm:px-10 md:px-14 lg:px-16 ${
          isScrolled ? `py-3 ${scrolledBg}` : 'py-4 sm:py-6 bg-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          {/* AKASH Brand Logo */}
          <Link
            to="/"
            className="group flex items-center focus:outline-none min-h-[44px] shrink-0"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={resetCursor}
            aria-label="AKASH Home"
          >
            {!logoError ? (
              <img
                src="/figma-assets/ak-nav.svg"
                alt="AK"
                width={58}
                height={44}
                onError={() => setLogoError(true)}
                className="h-6 sm:h-7 md:h-8 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <span className="font-display text-2xl md:text-3xl font-black tracking-tight text-[#ffffff] group-hover:text-[#fca311] transition-colors">
                AK<span className="text-[#fca311]">.</span>
              </span>
            )}
          </Link>

          {/* Right Action: Quick Nav Links + Fullscreen Menu Icon */}
          <div className="flex items-center gap-4 sm:gap-8">
            <nav className="hidden md:flex items-center gap-7 font-display text-sm sm:text-base font-bold tracking-tight">
              {[
                { label: 'Home', to: '/', end: true },
                { label: 'Work', to: '/projects', end: false },
                { label: 'About me', to: '/about', end: false },
                { label: 'Get in touch', to: '/connect', end: false },
              ].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={resetCursor}
                  className="relative py-1 group"
                >
                  {({ isActive }) => (
                    <>
                      <span
                        className={`transition-colors duration-300 ${
                          isActive
                            ? 'text-[#fca311]'
                            : 'text-[#ffffff]/85 group-hover:text-[#ffffff]'
                        }`}
                      >
                        {item.label}
                      </span>
                      {isActive && (
                        <motion.span
                          layoutId="navActiveRule"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                          className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[#fca311]"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            {/* Menu Toggle Button (Touch-optimized 44x44px target) */}
            <motion.button
              whileHover={{ scale: 1.06, rotate: menuOpen ? 90 : 12 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
              onClick={() => setMenuOpen(!menuOpen)}
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={resetCursor}
              aria-label={menuOpen ? 'Close Menu' : 'Open Menu'}
              className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors duration-300 cursor-pointer ${
                menuOpen
                  ? 'bg-[#fca311] text-[#000000] border-[#fca311]'
                  : 'border-[#ffffff]/25 text-[#ffffff] hover:bg-[#fca311] hover:text-[#000000] hover:border-[#fca311]'
              }`}
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </motion.button>
          </div>
        </div>
      </header>

      {/* Fullscreen Animated Swiss Typographic Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-50 bg-[#000000]/98 text-[#ffffff] backdrop-blur-2xl flex flex-col justify-between pt-24 pb-8 px-5 sm:px-12 md:px-16 overflow-y-auto overscroll-contain"
          >
            {/* Background Swiss Grid Lines */}
            <div
              className="absolute inset-0 opacity-5 pointer-events-none"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255, 255, 255, 0.2) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.2) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />

            {/* Overlay Body: Typographic Index Navigation + Telemetry Rail */}
            <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 py-4 my-auto">
              {/* Left Column: Huge Swiss Index Links */}
              <div className="lg:col-span-8 flex flex-col justify-center divide-y divide-[#ffffff]/10">
                {navLinks.map((link, idx) => {
                  const isActive =
                    link.path === '/'
                      ? location.pathname === '/'
                      : location.pathname.startsWith(link.path);

                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setMenuOpen(false)}
                        onMouseEnter={() => setCursorType('hover')}
                        onMouseLeave={resetCursor}
                        className="group flex flex-col sm:flex-row sm:items-baseline justify-between py-4 sm:py-7 transition-all"
                      >
                        <div className="flex items-baseline gap-3 sm:gap-6">
                          <span className="font-mono text-xs sm:text-base text-[#fca311] font-bold">
                            {link.number}
                          </span>
                          <span
                            className={`font-display text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight transition-transform duration-300 group-hover:translate-x-3 ${
                              isActive
                                ? 'text-[#fca311]'
                                : 'text-[#ffffff] group-hover:text-[#fca311]'
                            }`}
                          >
                            {link.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mt-1.5 sm:mt-0 font-mono text-xs text-[#e5e5e5]/60 group-hover:text-[#ffffff]">
                          <span>{link.label}</span>
                          <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[#fca311]" />
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Right Column: Sub-disciplines & Transmissions Rail */}
              <div className="lg:col-span-4 flex flex-col justify-between space-y-6 sm:space-y-8 border-t lg:border-t-0 lg:border-l border-[#ffffff]/15 pt-6 sm:pt-8 lg:pt-0 lg:pl-10">
                {/* Discipline Quick Jump */}
                <div className="space-y-3 sm:space-y-4">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#fca311] font-bold block">
                    // JUMP BY DISCIPLINE
                  </span>
                  <div className="space-y-2">
                    <Link
                      to="/projects/technology"
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between p-3 rounded-lg border border-[#ffffff]/15 hover:border-[#fca311] hover:bg-[#ffffff]/5 transition-all"
                    >
                      <div>
                        <span className="font-display font-bold text-sm block group-hover:text-[#fca311] transition-colors text-[#ffffff]">
                          Technology &amp; Systems
                        </span>
                        <span className="font-mono text-[10px] text-[#e5e5e5]/60">
                          Web Apps, Dev Tools &amp; Compilers
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#fca311]" />
                    </Link>

                    <Link
                      to="/projects/design"
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-center justify-between p-3 rounded-lg border border-[#ffffff]/15 hover:border-[#fca311] hover:bg-[#ffffff]/5 transition-all"
                    >
                      <div>
                        <span className="font-display font-bold text-sm block group-hover:text-[#fca311] transition-colors text-[#ffffff]">
                          Design &amp; Art Direction
                        </span>
                        <span className="font-mono text-[10px] text-[#e5e5e5]/60">
                          Posters, Brand Systems &amp; Type
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#fca311]" />
                    </Link>
                  </div>
                </div>

                {/* Direct Transmission Socials */}
                <div className="space-y-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#fca311] font-bold block">
                    // TRANSMISSIONS &amp; NETWORKS
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {socialLinks.map((s) => (
                      <a
                        key={s.name}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-[#e5e5e5]/80 hover:text-[#fca311] transition-colors flex items-center gap-1.5 py-1"
                      >
                        <span>{s.name}</span>
                        <ArrowUpRight className="w-3 h-3 text-[#fca311]" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Instant Copy Email Action */}
                <div className="pt-4 border-t border-[#ffffff]/15 space-y-3">
                  <button
                    onClick={() => {
                      setMenuOpen(false);
                      window.dispatchEvent(new CustomEvent('ak-replay-intro'));
                    }}
                    className="w-full py-2.5 px-3 rounded-lg border border-[#ffffff]/15 bg-[#ffffff]/5 hover:bg-[#fca311]/15 hover:border-[#fca311] font-mono text-xs uppercase text-[#e5e5e5] hover:text-[#fca311] transition-all flex items-center justify-between cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-[#fca311]" />
                      <span>REPLAY LANDING INTRO</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  <div>
                    <span className="font-mono text-[11px] text-[#e5e5e5]/60 block mb-2">
                      DIRECT INQUIRY
                    </span>
                    <button
                      onClick={copyEmail}
                      className="w-full min-h-[44px] py-3 px-4 bg-[#fca311] text-[#000000] font-mono text-xs uppercase tracking-wider font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-[#ffffff] transition-colors cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>EMAIL COPIED TO CLIPBOARD</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>COPY: CONTACT@AKASHKUNDU.DEV</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Overlay Footer Coordinates */}
            <div className="relative max-w-7xl mx-auto w-full flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-[#ffffff]/15 font-mono text-[11px] text-[#e5e5e5]/50 gap-2">
              <div>
                AKASH KUNDU ARCHIVE • SYSTEM PROTOCOL 2026
              </div>
              <div>
                PRESS <span className="text-[#fca311] font-bold">ESC</span> TO EXIT
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

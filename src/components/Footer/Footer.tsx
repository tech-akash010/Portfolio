import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { useCursor } from '../CustomCursor/CursorContext';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCursorType, resetCursor } = useCursor();
  const [copied, setCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('akashhofficial@gmail.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = 'mailto:akashhofficial@gmail.com';
    }
  };

  const navLinks = [
    { index: '01', name: 'HOME', path: '/' },
    { index: '02', name: 'WORK', path: '/projects' },
    { index: '03', name: 'ABOUT', path: '/about' },
    { index: '04', name: 'BLOGS', path: '/blog' },
    { index: '05', name: 'CONNECT', path: '/connect' },
  ];

  const socials = [
    {
      name: 'Behance',
      href: 'https://www.behance.net/',
      icon: '/figma-assets/07c2a.png',
      boxClass: 'w-11 h-11 sm:w-12 sm:h-12',
      imgClass: 'w-full h-full object-contain',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/in/akashkundu010/',
      icon: '/figma-assets/02052.png',
      boxClass: 'w-11 h-11 sm:w-12 sm:h-12 overflow-hidden',
      imgClass: 'w-[118%] h-[118%] max-w-none object-cover -ml-[9%] -mt-[9%]',
    },
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/0x.akash/',
      icon: '/figma-assets/83f46.png',
      boxClass: 'w-10 h-10 sm:w-[46px] sm:h-[46px] overflow-hidden',
      imgClass: 'w-[119%] h-[119%] max-w-none object-cover -ml-[9.5%] -mt-[9.5%]',
    },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#ffffff] text-[#000000] border-t border-[#000000]/15 overflow-hidden">
      <div className="relative max-w-[1440px] mx-auto w-full px-5 sm:px-10 md:px-14 lg:px-16 pt-12 sm:pt-16 pb-2">
        {/* Main Footer Split: Far-Left Connect + Far-Right Nav & Socials */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 lg:gap-16">
          {/* Far Left: Let's Connect + Email + Actions + Statement */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-7 max-w-xl"
          >
            <div className="space-y-2">
              <span className="font-big-shoulders font-bold text-2xl sm:text-3xl tracking-tight text-[#ff8c00] block">
                Let’s Connect
              </span>
              <a
                href="mailto:akashhofficial@gmail.com"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={resetCursor}
                className="group inline-flex items-center gap-3 font-display font-bold text-xl sm:text-3xl md:text-[32px] tracking-tight text-[#000000] hover:text-[#ff8c00] transition-colors break-all sm:break-normal"
              >
                <span className="relative">
                  akashhofficial@gmail.com
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-[#ff8c00] transition-all duration-300 group-hover:w-full" />
                </span>
                <img
                  src="/figma-assets/af2e3.png"
                  alt=""
                  width={39}
                  height={39}
                  className="w-7 h-7 sm:w-9 sm:h-9 object-contain shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </a>
            </div>

            <p className="font-questrial text-sm sm:text-base text-[#000000]/65 leading-relaxed max-w-md">
              Crafting expressive brand identities, editorial design systems, and tactile web experiences where engineering clarity meets visual direction.
            </p>

            {/* Action Pills: Copy Email, Start a Project, Back to Top */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCopyEmail}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={resetCursor}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border transition-colors cursor-pointer min-h-[40px] font-mono text-[11px] uppercase tracking-wider font-bold ${copied
                    ? 'border-[#4ad66d] bg-[#4ad66d]/15 text-[#000000]'
                    : 'border-[#000000]/20 hover:border-[#000000] hover:bg-[#000000]/[0.04] text-[#000000]'
                  }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#15803d]" />
                    <span>COPIED EMAIL</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#000000]/70" />
                    <span>COPY EMAIL</span>
                  </>
                )}
              </motion.button>

              <Link
                to="/connect"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={resetCursor}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#000000] text-[#ffffff] hover:bg-[#ff8c00] hover:text-[#000000] transition-colors min-h-[40px] font-mono text-[11px] uppercase tracking-wider font-bold"
              >
                <span>PROJECT INQUIRY</span>
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToTop}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={resetCursor}
                className="group inline-flex items-center gap-2 pl-4 pr-2 py-1.5 rounded-full border border-[#000000]/20 hover:border-[#ff8c00] hover:bg-[#ff8c00]/10 transition-colors cursor-pointer min-h-[40px]"
                aria-label="Back to top"
              >
                <span className="font-mono text-[11px] tracking-wider uppercase text-[#000000] font-bold">
                  TOP
                </span>
                <span className="w-6 h-6 rounded-full flex items-center justify-center bg-[#000000] text-[#ffffff] group-hover:bg-[#ff8c00] group-hover:text-[#000000] transition-colors">
                  <ArrowUp className="w-3 h-3" />
                </span>
              </motion.button>
            </div>
          </motion.div>

          {/* Far Right: Vertical Nav Stack + FOLLOW ME Social Icons */}
          <div className="flex flex-col items-start md:items-end gap-10 w-full md:w-auto">
            <div className="flex flex-col items-start md:items-end gap-3 w-full md:w-auto">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#000000]/45">
                DIRECTORY
              </span>
              <nav
                aria-label="Footer Navigation"
                className="flex flex-col items-start md:items-end gap-2 font-big-shoulders font-medium text-2xl sm:text-[32px] leading-none tracking-tight text-[#000000]"
              >
                {navLinks.map((link, idx) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <Link
                      to={link.path}
                      onMouseEnter={() => setCursorType('hover')}
                      onMouseLeave={resetCursor}
                      className="group inline-flex items-baseline gap-2.5 hover:text-[#ff8c00] transition-colors py-0.5"
                    >
                      <span className="font-mono text-[10px] tracking-widest text-[#000000]/35 group-hover:text-[#ff8c00] transition-colors">
                        {link.index}
                      </span>
                      <span className="transition-transform duration-300 group-hover:-translate-x-1">
                        {link.name}
                      </span>
                    </Link>
                  </motion.div>
                ))}
              </nav>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3 flex flex-col items-start md:items-end"
            >
              <span className="font-big-shoulders font-medium text-2xl sm:text-[30px] leading-none tracking-tight text-[#000000]">
                FOLLOW ME
              </span>
              <div className="flex items-center gap-3">
                {socials.map((s) => (
                  <motion.a
                    key={s.name}
                    whileHover={{ y: -3, scale: 1.06 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    onMouseEnter={() => setCursorType('external')}
                    onMouseLeave={resetCursor}
                    className={`${s.boxClass} relative hover:opacity-80 transition-opacity block`}
                  >
                    <img src={s.icon} alt={s.name} className={s.imgClass} />
                  </motion.a>
                ))}
                <motion.a
                  whileHover={{ y: -3, scale: 1.06 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  href="https://substack.com/@0xakash"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Substack"
                  onMouseEnter={() => setCursorType('external')}
                  onMouseLeave={resetCursor}
                  className="w-10 h-10 sm:w-[44px] sm:h-[44px] rounded-[9px] bg-[#000000] text-[#ffffff] hover:bg-[#ff6d1f] transition-colors flex items-center justify-center shrink-0"
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
                  </svg>
                </motion.a>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Hairline Copyright & Cadence Row */}
        <div className="mt-12 sm:mt-14 pt-4 border-t border-[#000000]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#000000]/50">
          <span>&copy; {currentYear} AKASH KUNDU. ALL RIGHTS RESERVED.</span>
          <span>THINK &middot; CREATE &middot; BUILD</span>
        </div>
      </div>

      {/* Bottom Full-Bleed AKASH Panchang Display Wordmark (shifted slightly upward) */}
      <div className="relative w-full overflow-hidden select-none pt-3 sm:pt-4 pb-6 sm:pb-8 leading-none">
        <motion.p
          initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-20px' }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="font-panchang text-[20vw] sm:text-[18.2vw] font-normal text-[#000000] text-center tracking-[-0.04em] leading-[0.82] whitespace-nowrap -translate-y-1 sm:-translate-y-2"
        >
          AKASH
        </motion.p>
      </div>
    </footer>
  );
};

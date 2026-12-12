import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';

const NAV_ITEMS = [
  { id: 'invitation', label: 'Invitation' },
  { id: 'couple', label: 'Couple' },
  { id: 'events', label: 'Events' },
  { id: 'venue', label: 'Venue' },
  { id: 'share', label: 'Share' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 25,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#C5A059]/25 bg-[#FFFDF9]/90 shadow-sm backdrop-blur-md'
          : 'bg-[#FAF7F2]/65 backdrop-blur-sm'
      }`}
    >
      {/* Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        className="h-[2.5px] origin-left bg-gradient-to-r from-[#D8A1A8] via-[#D4AF37] to-[#9CAF9E]"
        style={{ scaleX }}
      />

      <nav
        aria-label="Primary wedding navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <button
          type="button"
          onClick={() => scrollToSection('invitation')}
          className="group flex items-center gap-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C5A059]/55 bg-[#FAF4EB] font-display-gold text-xs font-semibold tracking-wider text-[#9E7B3B] transition group-hover:bg-[#F2D7D9]/45">
            {weddingConfig.monogram}
          </span>
          <span className="hidden font-serif-luxury text-lg font-semibold tracking-wide text-[#3B2F2F] sm:inline">
            {weddingConfig.bride.shortName} &amp; {weddingConfig.groom.shortName}
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wider text-[#5C4947] uppercase transition hover:bg-[#F2D7D9]/40 hover:text-[#3B2F2F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-full border border-[#C5A059]/40 bg-[#FFFDF9] p-2 text-[#3B2F2F] transition hover:bg-[#F2D7D9]/35 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Responsive Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#C5A059]/20 bg-[#FFFDF9]/98 md:hidden"
          >
            <ul className="grid grid-cols-2 gap-2 px-4 py-4">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="w-full rounded-xl border border-[#C5A059]/20 bg-[#FAF7F2] px-3 py-2.5 text-center text-xs font-medium tracking-wider text-[#3B2F2F] uppercase transition hover:border-[#C5A059]/50 hover:bg-[#F2D7D9]/30"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

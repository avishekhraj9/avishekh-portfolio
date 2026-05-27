'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Types ──────────────────────────────────────────────────────────────────
interface NavLink {
  label: string;
  href: string;
}

// ── Constants ──────────────────────────────────────────────────────────────
const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

// ── Component ──────────────────────────────────────────────────────────────
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Track scroll position for glassmorphism background
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll(); // check on mount
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section detection via IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Smooth scroll handler
  const scrollToSection = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      const id = href.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setMobileMenuOpen(false);
    },
    [],
  );

  // ── Render ─────────────────────────────────────────────────────────────
  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'backdrop-blur-xl bg-black/50 border-b border-white/10 shadow-lg shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          {/* ── Logo ────────────────────────────────────────────────── */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, '#home')}
            className="group relative font-heading text-xl font-bold tracking-tight select-none"
          >
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent transition-all duration-300 group-hover:from-blue-300 group-hover:via-cyan-300 group-hover:to-purple-300">
              Avishekh Raj
            </span>
            {/* subtle glow on hover */}
            <span className="pointer-events-none absolute -inset-2 -z-10 rounded-lg bg-gradient-to-r from-blue-400/0 via-cyan-400/0 to-purple-400/0 opacity-0 blur-xl transition-opacity duration-500 group-hover:from-blue-400/20 group-hover:via-cyan-400/20 group-hover:to-purple-400/20 group-hover:opacity-100" />
          </a>

          {/* ── Desktop links ───────────────────────────────────────── */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.replace('#', '');
              const isActive = activeSection === id;

              return (
                <li key={id}>
                  <a
                    href={href}
                    onClick={(e) => scrollToSection(e, href)}
                    className={`relative px-3 py-2 font-sans text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? 'text-white'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {label}

                    {/* Active gradient underline */}
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        className="absolute inset-x-1 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400"
                        transition={{
                          type: 'spring',
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}

                    {/* Hover glow */}
                    <span className="pointer-events-none absolute inset-0 -z-10 rounded-md bg-white/0 transition-colors duration-300 hover:bg-white/5" />
                  </a>
                </li>
              );
            })}
          </ul>

          {/* ── Mobile hamburger button ─────────────────────────────── */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            {/* Top line */}
            <motion.span
              animate={
                mobileMenuOpen
                  ? { rotate: 45, y: 7, width: 24 }
                  : { rotate: 0, y: 0, width: 24 }
              }
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="block h-[2px] rounded-full bg-white origin-center"
              style={{ width: 24 }}
            />
            {/* Middle line */}
            <motion.span
              animate={
                mobileMenuOpen
                  ? { opacity: 0, scaleX: 0 }
                  : { opacity: 1, scaleX: 1 }
              }
              transition={{ duration: 0.2 }}
              className="block h-[2px] w-6 rounded-full bg-white"
            />
            {/* Bottom line */}
            <motion.span
              animate={
                mobileMenuOpen
                  ? { rotate: -45, y: -7, width: 24 }
                  : { rotate: 0, y: 0, width: 18 }
              }
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="block h-[2px] rounded-full bg-white origin-center"
              style={{ width: 18 }}
            />
          </button>
        </nav>
      </motion.header>

      {/* ── Mobile overlay menu ──────────────────────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center backdrop-blur-2xl bg-black/80 md:hidden"
          >
            {/* Glass card */}
            <div className="relative flex flex-col items-center gap-6 rounded-2xl border border-white/10 bg-white/5 px-12 py-10 shadow-2xl">
              {/* Decorative gradient glow */}
              <span className="pointer-events-none absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-blue-500/20 via-transparent to-purple-500/20 blur-xl" />

              <ul className="flex flex-col items-center gap-2">
                {NAV_LINKS.map(({ label, href }, i) => {
                  const id = href.replace('#', '');
                  const isActive = activeSection === id;

                  return (
                    <motion.li
                      key={id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * i, duration: 0.35 }}
                    >
                      <a
                        href={href}
                        onClick={(e) => scrollToSection(e, href)}
                        className={`block rounded-lg px-8 py-3 text-center font-sans text-lg font-medium transition-all duration-300 ${
                          isActive
                            ? 'bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent'
                            : 'text-gray-300 hover:text-white'
                        }`}
                      >
                        {label}
                        {isActive && (
                          <span className="mx-auto mt-1 block h-0.5 w-8 rounded-full bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400" />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Search, Volume2, VolumeX, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useSmoothScroll } from './SmoothScroll';
import { useToast } from './ToastProvider';
import { MagneticButton } from './MagneticButton';
import { soundEngine } from '../utils/soundEngine';

interface NavbarProps {
  onOpenDossier: () => void;
  onOpenCommand: () => void;
}

const NAV_LINKS = [
  { id: 'philosophy', label: 'Ethos', index: '01' },
  { id: 'odyssey', label: 'Journey', index: '02' },
  { id: 'canon', label: 'Literature', index: '03' },
  { id: 'courses', label: 'Courses', index: '04' },
  { id: 'register', label: 'Register', index: '05' },
];

export function Navbar({ onOpenDossier, onOpenCommand }: NavbarProps) {
  const { activeSection, scrollTo, setLocked, subscribeScroll } = useSmoothScroll();
  const { showToast } = useToast();
  const progressBarRef = useRef<HTMLDivElement>(null);
  const scrolledRef = useRef(false);
  const [scrolled, setScrolled] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeScroll(({ scroll, progress }) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scale3d(${progress}, 1, 1)`;
      }
      const nextScrolled = scroll > 36;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }
    });

    return () => {
      unsubscribe();
    };
  }, [subscribeScroll]);

  useEffect(() => {
    setLocked(mobileOpen);
    return () => setLocked(false);
  }, [mobileOpen, setLocked]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    soundEngine.setEnabled(next);
    showToast(
      next ? 'Interface Acoustics On' : 'Interface Acoustics Muted',
      next ? 'Subtle tactile chimes enabled' : 'Silent mode restored'
    );
  };

  const handleNav = (id: string) => {
    setMobileOpen(false);
    scrollTo(`#${id}`, -64);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[140] focus:rounded-full focus:bg-[var(--ink-primary)] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--bg-pure)]"
      >
        Skip to main content
      </a>

      {/* GPU-Composited Top Scroll Progress Hairline */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="no-print fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left will-change-transform"
        style={{
          backgroundColor: 'var(--accent-vermilion)',
          transform: 'scale3d(0, 1, 1)',
        }}
      />

      {/* Balanced Rounded Capsule Aligned to Page Grid (.atelier-container) */}
      <header
        className={`no-print pointer-events-none fixed left-0 right-0 top-0 z-[60] transition-[padding] duration-300 ${
          scrolled ? 'pt-2.5' : 'pt-3.5'
        }`}
      >
        <div className="atelier-container">
          <nav
            aria-label="Primary navigation"
            className="pointer-events-auto flex w-full items-center justify-between gap-4 rounded-full border px-4 py-2 transition-[background-color,border-color,box-shadow] duration-300 md:px-6"
            style={{
              backgroundColor: scrolled
                ? 'var(--glass-ivory)'
                : 'color-mix(in oklch, var(--bg-pure) 90%, transparent)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              contain: 'layout style',
              transform: 'translateZ(0)',
              borderColor: scrolled ? 'var(--hairline-strong)' : 'var(--hairline)',
              boxShadow: scrolled
                ? '0 10px 32px -16px oklch(15% 0.02 260 / 0.15)'
                : '0 6px 22px -14px oklch(15% 0.02 260 / 0.09)',
            }}
          >
            {/* Left: Brand Wordmark + Subtle Section Tag */}
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() => scrollTo('#hero', 0)}
                className="flex items-baseline gap-1.5 text-left transition-opacity hover:opacity-75"
                data-cursor="TOP"
              >
                <span className="font-editorial-serif text-[1.4rem] font-semibold italic leading-none tracking-tight text-[var(--ink-primary)]">
                  {PORTFOLIO_DATA.identity.monogram}
                </span>
                <span className="whitespace-nowrap font-editorial-display text-[13.5px] font-medium tracking-tight text-[var(--ink-primary)]">
                  Chidanand Navi
                </span>
              </button>

              <span
                aria-hidden="true"
                className="hidden h-3.5 w-px md:inline-block"
                style={{ backgroundColor: 'var(--hairline-strong)' }}
              />

              <span
                className="hidden font-editorial-mono text-[10px] tracking-[0.18em] uppercase md:inline-block"
                style={{ color: 'var(--ink-muted)' }}
              >
                § {activeSection.toUpperCase()}
              </span>
            </div>

            {/* Center: Clean Editorial Links with Active Micro-Dot */}
            <ul className="hidden items-center gap-7 lg:flex">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id} className="relative">
                    <button
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className="editorial-link py-1 text-[13px] font-medium tracking-tight transition-colors"
                      style={{
                        color: isActive ? 'var(--accent-vermilion)' : 'var(--ink-secondary)',
                      }}
                    >
                      <span className="font-editorial-mono text-[9.5px] opacity-50">{item.index}</span>
                      <span>{item.label}</span>
                    </button>
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-dot"
                        aria-hidden="true"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="pointer-events-none absolute -bottom-1 left-1/2 h-1 w-3.5 -translate-x-1/2 rounded-full"
                        style={{ backgroundColor: 'var(--accent-vermilion)' }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Right: Balanced Utility Controls + Quick Finder + Acoustic Equalizer + Single Dark CTA Pill */}
            <div className="flex items-center gap-2.5 sm:gap-3.5">
              <button
                type="button"
                onClick={onOpenCommand}
                aria-label="Open Academic Quick Finder"
                title="Search courses, papers & CV (Ctrl+K)"
                data-cursor="SEARCH"
                className="inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 font-editorial-mono text-[10.5px] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                style={{
                  borderColor: 'var(--hairline)',
                  backgroundColor: 'var(--bg-canvas)',
                  color: 'var(--ink-secondary)',
                }}
              >
                <Search className="h-3.5 w-3.5" style={{ color: 'var(--accent-vermilion)' }} />
                <span className="hidden tracking-wider xl:inline">⌘K</span>
              </button>

              <button
                type="button"
                onClick={toggleSound}
                aria-label={soundOn ? 'Mute interface acoustics' : 'Enable subtle interface acoustics'}
                title={soundOn ? 'Acoustics: On' : 'Acoustics: Off'}
                className="hidden h-8 items-center justify-center gap-1.5 rounded-full px-2 transition-colors hover:bg-[var(--bg-stone)] sm:inline-flex"
                style={{
                  color: soundOn ? 'var(--accent-vermilion)' : 'var(--ink-muted)',
                }}
              >
                {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                {/* 3-Bar Live Acoustic Micro-Bars */}
                <span aria-hidden="true" className="flex h-3 items-end gap-[2px]">
                  <span
                    className={`w-[2px] rounded-full bg-current transition-all duration-300 ${
                      soundOn ? 'h-3 animate-pulse' : 'h-1 opacity-45'
                    }`}
                  />
                  <span
                    className={`w-[2px] rounded-full bg-current transition-all duration-300 ${
                      soundOn ? 'h-2 animate-pulse [animation-delay:140ms]' : 'h-1.5 opacity-45'
                    }`}
                  />
                  <span
                    className={`w-[2px] rounded-full bg-current transition-all duration-300 ${
                      soundOn ? 'h-2.5 animate-pulse [animation-delay:280ms]' : 'h-1 opacity-45'
                    }`}
                  />
                </span>
              </button>

              <button
                type="button"
                onClick={onOpenDossier}
                data-cursor="CV"
                className="editorial-link hidden whitespace-nowrap py-1 text-[13px] font-medium tracking-tight text-[var(--ink-primary)] transition-colors hover:text-[var(--accent-vermilion)] md:inline-flex"
              >
                <span>Resume / CV</span>
              </button>

              <MagneticButton
                onClick={() => handleNav('contact')}
                cursorLabel="CONTACT"
                strength={0.22}
                className="rounded-full bg-[var(--ink-primary)] px-4 py-1.5 text-xs font-medium tracking-wide text-[var(--bg-pure)] transition-opacity hover:opacity-90"
              >
                <span>Connect</span>
                <ArrowUpRight className="h-3 w-3" />
              </MagneticButton>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-stone)] lg:hidden"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Index Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-6%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-6%' }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="no-print fixed inset-0 z-[95] flex flex-col justify-between p-6"
            style={{ backgroundColor: 'var(--bg-canvas)' }}
          >
            <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: 'var(--hairline)' }}>
              <span className="font-editorial-serif text-2xl font-semibold italic">
                Chidanand Navi<span style={{ color: 'var(--accent-vermilion)' }}>.</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile menu" className="my-auto flex flex-col gap-5">
              {NAV_LINKS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.35 }}
                  onClick={() => handleNav(item.id)}
                  className="flex items-baseline gap-4 border-b pb-3 text-left"
                  style={{ borderColor: 'var(--hairline)' }}
                >
                  <span className="font-editorial-mono text-xs" style={{ color: 'var(--accent-vermilion)' }}>
                    {item.index}
                  </span>
                  <span className="font-editorial-serif text-4xl font-medium italic text-[var(--ink-primary)]">
                    {item.label}
                  </span>
                </motion.button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenCommand();
                }}
                className="flex items-baseline gap-4 border-b pb-3 text-left"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <span className="font-editorial-mono text-xs" style={{ color: 'var(--accent-vermilion)' }}>
                  ⌘K
                </span>
                <span className="font-editorial-serif text-4xl font-medium italic text-[var(--ink-primary)]">
                  Search Academic Index
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDossier();
                }}
                className="flex items-baseline gap-4 border-b pb-3 text-left"
                style={{ borderColor: 'var(--hairline)' }}
              >
                <span className="font-editorial-mono text-xs" style={{ color: 'var(--accent-vermilion)' }}>
                  06
                </span>
                <span className="font-editorial-serif text-4xl font-medium italic text-[var(--ink-primary)]">
                  Full Academic CV
                </span>
              </button>
            </nav>

            <div className="flex items-center justify-between pt-4 text-xs" style={{ color: 'var(--ink-muted)' }}>
              <span className="font-editorial-mono uppercase tracking-widest">Vijayapura · Karnataka</span>
              <button type="button" onClick={toggleSound} className="font-editorial-mono uppercase underline">
                {soundOn ? 'Sound On' : 'Sound Off'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, BookOpen, ClipboardCheck, FileText, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { useSmoothScroll } from './SmoothScroll';
import { TiltFrame } from './TiltFrame';

const HeroWebGLCanvas = lazy(() =>
  import('./HeroWebGLCanvas').then((mod) => ({ default: mod.HeroWebGLCanvas }))
);

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  ready: boolean;
  onOpenDossier: () => void;
}

export function HeroSection({ ready, onOpenDossier }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const stampScrollRef = useRef<HTMLSpanElement>(null);
  const [mountWebGL, setMountWebGL] = useState(false);
  const { scrollTo, subscribeScroll } = useSmoothScroll();

  useEffect(() => {
    const id = window.setTimeout(() => setMountWebGL(true), 120);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    return subscribeScroll(({ scroll }) => {
      if (stampScrollRef.current) {
        stampScrollRef.current.style.transform = `translate3d(0, 0, 0) rotate(${(scroll * 0.14).toFixed(1)}deg)`;
      }
    });
  }, [subscribeScroll]);

  // Pre-hide hero motion nodes before paint so there is zero FOUC/flicker flash
  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.set('.hero-stagger', { y: 28, opacity: 0 });
      gsap.set('.hero-headline-word', { yPercent: 108, opacity: 0 });
      if (portraitImgRef.current) {
        gsap.set(portraitImgRef.current, { scale: 1.09 });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.to('.hero-headline-word', {
        yPercent: 0,
        opacity: 1,
        duration: 1.05,
        stagger: 0.08,
        ease: 'expo.out',
        clearProps: 'transform,opacity',
      });

      gsap.to('.hero-stagger', {
        y: 0,
        opacity: 1,
        duration: 0.95,
        stagger: 0.075,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (portraitImgRef.current) {
        gsap.to(portraitImgRef.current, {
          scale: 1,
          duration: 1.4,
          ease: 'expo.out',
        });

        gsap.to(portraitImgRef.current, {
          yPercent: 7,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      if (portraitParallaxRef.current) {
        gsap.to(portraitParallaxRef.current, {
          y: 22,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [ready]);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden pb-5 pt-24 md:pb-6 md:pt-24"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <div aria-hidden="true" className="sunlit-aura pointer-events-none absolute inset-0 opacity-50" />
      {mountWebGL && (
        <Suspense fallback={null}>
          <HeroWebGLCanvas />
        </Suspense>
      )}

      {/* Architectural Registration Hairline Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--hairline) 1px, transparent 1px), linear-gradient(to bottom, var(--hairline) 1px, transparent 1px)',
          backgroundSize: '120px 120px',
          maskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      <div className="atelier-container relative z-10 my-auto grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Editorial Statement */}
        <div className="flex flex-col items-start lg:col-span-7">
          <div
            className="hero-stagger mb-3 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1"
            style={{
              backgroundColor: 'var(--bg-pure)',
              borderColor: 'var(--hairline-strong)',
            }}
          >
            <span className="relative flex h-2 w-2">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70"
                style={{ backgroundColor: 'var(--accent-vermilion)' }}
              />
              <span
                className="relative inline-flex h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--accent-vermilion)' }}
              />
            </span>
            <span
              className="font-editorial-mono text-[10.5px] font-medium tracking-[0.14em] uppercase"
              style={{ color: 'var(--ink-secondary)' }}
            >
              {PORTFOLIO_DATA.identity.availabilityBadge}
            </span>
          </div>

          <p
            className="hero-stagger mb-1.5 font-editorial-mono text-[11px] tracking-[0.2em] uppercase"
            style={{ color: 'var(--ink-muted)' }}
          >
            {PORTFOLIO_DATA.identity.fullName} · {PORTFOLIO_DATA.identity.qualificationsShort}
          </p>

          <h1 className="text-hero-scale mb-3.5 font-editorial-display font-medium text-[var(--ink-primary)]">
            {PORTFOLIO_DATA.identity.heroHeadlineLines.map((line) => {
              const isAccent = line === PORTFOLIO_DATA.identity.heroAccentLine;
              return (
                <span key={line} className="split-line-mask">
                  <span
                    className={`hero-headline-word inline-block ${
                      isAccent ? 'font-editorial-serif font-normal italic pr-3' : ''
                    }`}
                    style={{
                      color: isAccent ? 'var(--accent-vermilion)' : 'var(--ink-primary)',
                    }}
                  >
                    {line}
                  </span>
                </span>
              );
            })}
          </h1>

          <p
            className="hero-stagger mb-3.5 max-w-xl text-sm leading-relaxed md:text-base"
            style={{ color: 'var(--ink-secondary)' }}
          >
            {PORTFOLIO_DATA.identity.heroBio}
          </p>

          <blockquote
            className="hero-stagger mb-5 max-w-lg border-l-2 pl-4 font-editorial-serif text-lg italic leading-snug md:text-[1.2rem]"
            style={{
              borderColor: 'var(--accent-vermilion)',
              color: 'var(--ink-primary)',
            }}
          >
            {PORTFOLIO_DATA.identity.quote}
          </blockquote>

          {/* Magnetic Action Row */}
          <div className="hero-stagger flex flex-wrap items-center gap-3">
            <MagneticButton
              onClick={() => scrollTo('#courses', -72)}
              cursorLabel="COURSES"
              className="rounded-full bg-[var(--ink-primary)] px-6 py-3 text-sm font-medium tracking-wide text-[var(--bg-pure)] shadow-sm transition-all hover:opacity-90 hover:shadow-md"
            >
              <BookOpen className="h-4 w-4" />
              <span>Explore Courses</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollTo('#register', -72)}
              cursorLabel="REGISTER"
              className="rounded-full border border-[var(--accent-vermilion)] bg-[var(--accent-vermilion-soft)] px-5 py-3 text-sm font-medium tracking-wide text-[var(--accent-vermilion)] transition-colors hover:bg-[var(--accent-vermilion)] hover:text-[var(--bg-pure)]"
            >
              <ClipboardCheck className="h-4 w-4" />
              <span>Evaluation Register</span>
            </MagneticButton>

            <MagneticButton
              onClick={onOpenDossier}
              cursorLabel="CV"
              className="rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-pure)] px-5 py-3 text-sm font-medium tracking-wide text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
            >
              <FileText className="h-4 w-4" />
              <span>Full Resume</span>
            </MagneticButton>
          </div>
        </div>

        {/* Right Column: Authentic Framed Faculty Portrait with Subtle 3D Tilt */}
        <div className="hero-stagger relative lg:col-span-5">
          <div ref={portraitParallaxRef} className="will-change-transform">
          <TiltFrame maxTilt={5}>
            <div
              ref={portraitWrapRef}
              className="relative mx-auto max-w-[365px] rounded-[28px] border p-3 shadow-[0_28px_70px_-30px_oklch(20%_0.02_75_/_0.18)]"
              style={{
                backgroundColor: 'var(--bg-pure)',
                borderColor: 'var(--hairline)',
              }}
              data-cursor="CHIDANAND NAVI"
            >
            <span
              aria-hidden="true"
              className="absolute -left-2.5 -top-2.5 font-editorial-mono text-xs"
              style={{ color: 'var(--accent-bronze)' }}
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-2.5 -right-2.5 font-editorial-mono text-xs"
              style={{ color: 'var(--accent-bronze)' }}
            >
              +
            </span>

            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] bg-[var(--bg-stone)]">
              <img
                ref={portraitImgRef}
                src={PORTFOLIO_DATA.identity.portraitHero}
                alt="Prof. Chidanand Navi wearing faculty badge at BLDEA's A. S. Patil College of Commerce"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-[50%_10%]"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                style={{
                  background:
                    'linear-gradient(to top, oklch(16% 0.015 260 / 0.62) 0%, transparent 100%)',
                }}
              />

              <div
                className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between rounded-2xl border px-3.5 py-2.5"
                style={{
                  backgroundColor: 'oklch(100% 0 0 / 0.94)',
                  borderColor: 'color-mix(in oklch, var(--bg-pure) 55%, transparent)',
                }}
              >
                <div>
                  <p className="font-editorial-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-muted)]">
                    Assistant Professor · English
                  </p>
                  <p className="font-editorial-display text-sm font-semibold text-[var(--ink-primary)]">
                    10+ Yrs · BBA &amp; BCA Faculty
                  </p>
                </div>
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full"
                  style={{
                    backgroundColor: 'var(--accent-vermilion-soft)',
                    color: 'var(--accent-vermilion)',
                  }}
                >
                  <Sparkles className="h-4 w-4" />
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between px-2 pt-2.5 pb-1">
              <span className="font-editorial-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                FIG. 01 — FACULTY PORTRAIT
              </span>
              <span className="font-editorial-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
                VIJAYAPURA · KA
              </span>
            </div>
          </div>
          </TiltFrame>
          </div>

          <MagneticButton
            onClick={() => scrollTo('#philosophy', -72)}
            aria-label="Scroll to teaching philosophy"
            strength={0.36}
            cursorLabel="SCROLL"
            className="group absolute -right-4 -top-6 hidden h-24 w-24 items-center justify-center rounded-full border shadow-sm transition-transform duration-300 hover:scale-105 xl:flex"
            style={{
              backgroundColor: 'var(--bg-pure)',
              borderColor: 'var(--hairline-strong)',
            }}
          >
            <span className="relative flex h-20 w-20 items-center justify-center">
              <span ref={stampScrollRef} className="flex h-20 w-20 items-center justify-center will-change-transform">
              <svg
                viewBox="0 0 100 100"
                className="animate-slow-spin h-20 w-20 transition-transform duration-500 group-hover:scale-105"
              >
                <defs>
                  <path
                    id="hero-stamp-circle"
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill="currentColor"
                  fontSize="7.4"
                  letterSpacing="2.1"
                  className="font-editorial-mono uppercase"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  <textPath href="#hero-stamp-circle" startOffset="2%">
                    ENGLISH • LITERATURE • PEDAGOGY •
                  </textPath>
                </text>
              </svg>
              </span>
              <span
                className="absolute font-editorial-serif text-base italic transition-transform duration-300 group-hover:translate-y-1"
                style={{ color: 'var(--accent-vermilion)' }}
              >
                ↓
              </span>
            </span>
          </MagneticButton>
        </div>
      </div>

      {/* Bottom Metadata Bar */}
      <div
        className="atelier-container relative z-10 mt-4 hidden items-center justify-between border-t pt-3 md:flex"
        style={{ borderColor: 'var(--hairline)' }}
      >
        <span className="font-editorial-mono text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
          {PORTFOLIO_DATA.identity.institution}
        </span>
        <span className="font-editorial-mono text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
          Scroll to Explore Monograph ↓
        </span>
      </div>
    </section>
  );
}

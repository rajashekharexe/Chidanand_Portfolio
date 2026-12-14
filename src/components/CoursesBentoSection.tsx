import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, BookMarked, CheckCircle2, ClipboardList, Clock, GraduationCap, X } from 'lucide-react';
import { PORTFOLIO_DATA, type CourseItem } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { useSmoothScroll } from './SmoothScroll';
import { KineticHeading } from './KineticHeading';
import { soundEngine } from '../utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ['All', 'BBA', 'BCA', 'Pedagogy'] as const;

export function CoursesBentoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const deskImgRef = useRef<HTMLImageElement>(null);
  const { scrollTo, setLocked } = useSmoothScroll();
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [activeCourse, setActiveCourse] = useState<CourseItem | null>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (gridRef.current) {
        gsap.from(gridRef.current, {
          y: 26,
          opacity: 0,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 87%',
            once: true,
          },
        });
      }

      if (deskImgRef.current) {
        gsap.fromTo(
          deskImgRef.current,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const filteredCourses =
    selectedCategory === 'All'
      ? PORTFOLIO_DATA.courses
      : PORTFOLIO_DATA.courses.filter((c) => c.category === selectedCategory);

  useEffect(() => {
    setLocked(Boolean(activeCourse));
    return () => setLocked(false);
  }, [activeCourse, setLocked]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCourse(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openCourse = (course: CourseItem) => {
    soundEngine.playChime(587.33, 0.12);
    setActiveCourse(course);
  };

  const handleCardPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="courses"
      ref={sectionRef}
      className="offscreen-section relative border-t py-24 md:py-36"
      style={{
        backgroundColor: 'var(--bg-pure)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="atelier-container">
        <KineticHeading className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span
                className="font-editorial-mono text-xs tracking-[0.2em] uppercase"
                style={{ color: 'var(--accent-vermilion)' }}
              >
                04 / Courses &amp; Syllabi
              </span>
              <span className="h-px w-16" style={{ backgroundColor: 'var(--hairline-strong)' }} />
            </div>

            <h2 className="text-section-scale font-editorial-display font-medium text-[var(--ink-primary)]">
              BBA, BCA &amp;{' '}
              <span className="font-editorial-serif font-normal italic" style={{ color: 'var(--accent-vermilion)' }}>
                Pedagogy
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter courses by program"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full border p-1.5"
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--hairline)',
            }}
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => {
                    soundEngine.playTick();
                    setSelectedCategory(category);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-all duration-300 ${
                    active
                      ? 'bg-[var(--ink-primary)] text-[var(--bg-pure)] shadow-sm'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-stone)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </KineticHeading>

        <div ref={gridRef}>
        <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
          {/* Scholar's Desk Visual Anchor */}
          <motion.div
            layout
            className={`relative flex flex-col overflow-hidden rounded-3xl border p-3 ${
              selectedCategory === 'All' ? 'lg:col-span-5' : 'lg:col-span-4'
            }`}
            style={{
              backgroundColor: 'var(--bg-canvas)',
              borderColor: 'var(--hairline)',
            }}
          >
            <div className="relative min-h-[340px] flex-1 overflow-hidden rounded-2xl bg-[var(--bg-stone)]">
              <img
                ref={deskImgRef}
                src={PORTFOLIO_DATA.identity.deskImage}
                alt="Study desk with notebooks, books, and brass writing tools"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full scale-[1.1] object-cover transition-transform duration-700 hover:scale-[1.13] will-change-transform"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, oklch(14% 0.015 260 / 0.86) 0%, oklch(14% 0.015 260 / 0.25) 42%, transparent 72%)',
                }}
              />
              <span
                className="absolute left-4 top-4 rounded-full border px-3 py-1 font-editorial-mono text-[10px] font-medium tracking-[0.14em] uppercase"
                style={{
                  backgroundColor: 'color-mix(in oklch, var(--bg-pure) 92%, transparent)',
                  borderColor: 'var(--hairline)',
                  color: 'var(--ink-primary)',
                }}
              >
                BLDEA&apos;s A. S. Patil College · Autonomous
              </span>
              <div
                className="absolute bottom-4 left-4 right-4 text-white"
                style={{ textShadow: '0 2px 12px oklch(10% 0.01 260 / 0.45)' }}
              >
                <p className="font-editorial-serif text-lg italic leading-snug md:text-xl">
                  English-I &amp; English-III structured around 30 marks continuous IA and 70 marks semester theory.
                </p>
              </div>
            </div>
          </motion.div>

          <AnimatePresence mode="popLayout">
            {filteredCourses.map((course, idx) => {
              const spanClass =
                selectedCategory === 'All' && idx === 0
                  ? 'lg:col-span-7'
                  : selectedCategory === 'All' && idx >= 1 && idx <= 2
                    ? 'lg:col-span-6'
                    : selectedCategory === 'All'
                      ? 'lg:col-span-6'
                      : 'lg:col-span-4';

              return (
                <motion.article
                  key={course.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  onMouseMove={handleCardPointerMove}
                  className={`group relative flex flex-col justify-between overflow-clip rounded-3xl border p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-28px_oklch(15%_0.02_260_/_0.14)] md:p-9 ${spanClass}`}
                  style={{
                    backgroundColor: course.featured ? 'var(--bg-canvas)' : 'var(--bg-pure)',
                    borderColor: 'var(--hairline)',
                  }}
                  data-cursor="SYLLABUS"
                >
                  {/* Subtle Daylight Cursor Halo */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{
                      background:
                        'radial-gradient(280px circle at var(--mx, 50%) var(--my, 50%), oklch(50% 0.18 262 / 0.08), transparent 70%)',
                    }}
                  />
                  <div className="relative z-10">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="rounded-full px-3 py-1 font-editorial-mono text-[11px] font-medium tracking-[0.12em]"
                          style={{
                            backgroundColor: course.featured ? 'var(--accent-vermilion)' : 'var(--bg-stone)',
                            color: course.featured ? 'var(--bg-pure)' : 'var(--ink-primary)',
                          }}
                        >
                          {course.code}
                        </span>
                        <span className="font-editorial-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                          {course.category}
                        </span>
                      </div>

                      <span className="font-editorial-mono text-[11px] text-[var(--ink-secondary)]">
                        {course.level}
                      </span>
                    </div>

                    <h3 className="mb-3 font-editorial-display text-2xl font-semibold tracking-tight text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-vermilion)] md:text-3xl">
                      {course.title}
                    </h3>

                    <p className="mb-6 text-sm leading-relaxed md:text-base" style={{ color: 'var(--ink-secondary)' }}>
                      {course.tagline}
                    </p>
                  </div>

                  <div
                    className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5"
                    style={{ borderColor: 'var(--hairline)' }}
                  >
                    <div className="flex flex-wrap items-center gap-4 text-xs" style={{ color: 'var(--ink-muted)' }}>
                      <span className="inline-flex items-center gap-1.5 font-editorial-mono">
                        <Clock className="h-3.5 w-3.5" />
                        {course.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-editorial-mono">
                        <ClipboardList className="h-3.5 w-3.5" />
                        {course.assessmentSplit}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openCourse(course)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] px-4 py-2 text-xs font-medium tracking-wide text-[var(--ink-primary)] transition-colors group-hover:border-[var(--ink-primary)] group-hover:bg-[var(--ink-primary)] group-hover:text-[var(--bg-pure)]"
                    >
                      <span>Inspect Syllabus</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
        </div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {activeCourse && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="syllabus-modal-title"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setActiveCourse(null)}
                className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8"
                style={{
                  backgroundColor: 'oklch(15% 0.015 260 / 0.48)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 16, scale: 0.98 }}
                  transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  data-lenis-prevent
                  className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border p-6 shadow-2xl md:p-10"
                  style={{
                    backgroundColor: 'var(--bg-pure)',
                    borderColor: 'var(--hairline)',
                  }}
                >
                  <div
                    className="mb-6 flex items-start justify-between gap-4 border-b pb-6"
                    style={{ borderColor: 'var(--hairline)' }}
                  >
                    <div>
                      <div className="mb-2 flex items-center gap-2.5">
                        <span
                          className="rounded-full px-3 py-1 font-editorial-mono text-[11px] font-medium"
                          style={{ backgroundColor: 'var(--accent-vermilion)', color: 'var(--bg-pure)' }}
                        >
                          {activeCourse.code}
                        </span>
                        <span className="font-editorial-mono text-xs text-[var(--ink-muted)]">
                          {activeCourse.level} · {activeCourse.duration}
                        </span>
                      </div>
                      <h3
                        id="syllabus-modal-title"
                        className="font-editorial-display text-2xl font-semibold text-[var(--ink-primary)] md:text-4xl"
                      >
                        {activeCourse.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveCourse(null)}
                      aria-label="Close syllabus modal"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--hairline-strong)] transition-colors hover:bg-[var(--bg-stone)]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mb-8 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {activeCourse.description}
                  </p>

                  <div
                    className="mb-8 rounded-2xl border p-6"
                    style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--hairline)' }}
                  >
                    <h4 className="mb-4 flex items-center gap-2 font-editorial-mono text-xs font-medium tracking-[0.16em] uppercase text-[var(--ink-primary)]">
                      <GraduationCap className="h-4 w-4" style={{ color: 'var(--accent-vermilion)' }} />
                      Learning Outcomes
                    </h4>
                    <ul className="space-y-2.5">
                      {activeCourse.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-vermilion)' }} />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-8">
                    <h4 className="mb-4 font-editorial-mono text-xs font-medium tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                      Course Structure &amp; Assessment
                    </h4>
                    <div className="divide-y rounded-2xl border" style={{ borderColor: 'var(--hairline)' }}>
                      {activeCourse.syllabus.map((unit) => (
                        <div key={unit.week} className="flex flex-col gap-1 p-4 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <span className="font-editorial-mono text-[11px] uppercase" style={{ color: 'var(--accent-vermilion)' }}>
                              {unit.week}
                            </span>
                            <p className="font-editorial-display text-base font-semibold text-[var(--ink-primary)]">
                              {unit.topic}
                            </p>
                          </div>
                          <span className="text-xs sm:text-right" style={{ color: 'var(--ink-secondary)' }}>
                            {unit.focus}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h4 className="mb-3 flex items-center gap-2 font-editorial-mono text-xs font-medium tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                      <BookMarked className="h-3.5 w-3.5" />
                      Related Scholarship &amp; Texts
                    </h4>
                    <ul className="space-y-1.5 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                      {activeCourse.readings.map((book) => (
                        <li key={book} className="font-editorial-serif text-lg italic text-[var(--ink-primary)]">
                          — {book}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="flex flex-wrap items-center justify-between gap-4 border-t pt-6"
                    style={{ borderColor: 'var(--hairline)' }}
                  >
                    <span className="font-editorial-mono text-xs text-[var(--ink-muted)]">
                      {activeCourse.assessmentSplit}
                    </span>
                    <MagneticButton
                      onClick={() => {
                        setActiveCourse(null);
                        setTimeout(() => scrollTo('#register', -72), 180);
                      }}
                      className="rounded-full bg-[var(--ink-primary)] px-6 py-3 text-xs font-medium tracking-wide text-[var(--bg-pure)]"
                    >
                      <span>Open Student Register</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

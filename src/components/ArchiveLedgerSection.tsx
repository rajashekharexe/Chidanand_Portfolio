import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BookOpenText, Briefcase, ChevronDown, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { KineticHeading } from './KineticHeading';
import { soundEngine } from '../utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);

type LedgerTab = 'georj' | 'conferences' | 'career';
type ConfLevelFilter = 'All' | 'International' | 'National' | 'State Level';

export function ArchiveLedgerSection() {
  const [activeTab, setActiveTab] = useState<LedgerTab>('georj');
  const [confFilter, setConfFilter] = useState<ConfLevelFilter>('All');
  const [expandedId, setExpandedId] = useState<string | null>(PORTFOLIO_DATA.georjPublications[0].id);
  const [previewData, setPreviewData] = useState<{ image: string; tag: string; sub: string } | null>(null);

  const ledgerBodyRef = useRef<HTMLDivElement>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);
  const quickXRef = useRef<gsap.QuickToFunc | null>(null);
  const quickYRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    if (!ledgerBodyRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from(ledgerBodyRef.current, {
        y: 24,
        opacity: 0,
        duration: 0.72,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: ledgerBodyRef.current,
          start: 'top 87%',
          once: true,
        },
      });
    }, ledgerBodyRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!previewCardRef.current) return;
    quickXRef.current = gsap.quickTo(previewCardRef.current, 'x', {
      duration: 0.32,
      ease: 'power3.out',
      force3D: true,
    });
    quickYRef.current = gsap.quickTo(previewCardRef.current, 'y', {
      duration: 0.32,
      ease: 'power3.out',
      force3D: true,
    });
  }, []);

  const handleRowPointerMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!quickXRef.current || !quickYRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const clampedX = Math.min(window.innerWidth - 280, Math.max(16, e.clientX + 24));
    const clampedY = Math.min(window.innerHeight - 210, Math.max(84, e.clientY - 90));
    quickXRef.current(clampedX);
    quickYRef.current(clampedY);
  };

  const filteredConferences =
    confFilter === 'All'
      ? PORTFOLIO_DATA.conferences
      : PORTFOLIO_DATA.conferences.filter((c) => c.level === confFilter);

  return (
    <section
      id="archive"
      className="offscreen-section relative border-t py-24 md:py-36"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--hairline)',
      }}
    >
      {/* Floating Cursor-Follow Editorial Preview Card */}
      <div
        ref={previewCardRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[55] hidden w-64 overflow-hidden rounded-2xl border p-2.5 shadow-2xl transition-opacity duration-200 lg:block ${
          previewData && activeTab !== 'career' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundColor: 'var(--bg-pure)',
          borderColor: 'var(--hairline-strong)',
        }}
      >
        {previewData && (
          <>
            <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[var(--bg-stone)]">
              <img src={previewData.image} alt="" className="h-full w-full object-cover object-top" />
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
              <span
                className="font-editorial-mono text-[10px] uppercase tracking-widest"
                style={{ color: 'var(--accent-vermilion)' }}
              >
                {previewData.tag}
              </span>
              <span className="truncate font-editorial-mono text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                {previewData.sub}
              </span>
            </div>
          </>
        )}
      </div>

      <div className="atelier-container">
        <KineticHeading className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span
                className="font-editorial-mono text-xs tracking-[0.2em] uppercase"
                style={{ color: 'var(--accent-vermilion)' }}
              >
                05 / Complete Archive &amp; Credentials
              </span>
              <span className="h-px w-16" style={{ backgroundColor: 'var(--hairline-strong)' }} />
            </div>

            <h2 className="text-section-scale font-editorial-display font-medium text-[var(--ink-primary)]">
              Publications, Papers &amp;{' '}
              <span className="font-editorial-serif font-normal italic" style={{ color: 'var(--accent-vermilion)' }}>
                Degrees
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Academic record categories"
            className="inline-flex shrink-0 flex-wrap items-center gap-1 rounded-full border p-1.5 lg:flex-nowrap"
            style={{
              backgroundColor: 'var(--bg-pure)',
              borderColor: 'var(--hairline)',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'georj'}
              onClick={() => {
                soundEngine.playTick();
                setActiveTab('georj');
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition-all duration-300 ${
                activeTab === 'georj'
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-pure)] shadow-sm'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-stone)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <BookOpenText className="h-3.5 w-3.5" />
              <span>GEORJ Journal (05)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'conferences'}
              onClick={() => {
                soundEngine.playTick();
                setActiveTab('conferences');
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition-all duration-300 ${
                activeTab === 'conferences'
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-pure)] shadow-sm'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-stone)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Award className="h-3.5 w-3.5" />
              <span>Seminars &amp; Papers (13)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'career'}
              onClick={() => {
                soundEngine.playTick();
                setActiveTab('career');
              }}
              className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition-all duration-300 ${
                activeTab === 'career'
                  ? 'bg-[var(--ink-primary)] text-[var(--bg-pure)] shadow-sm'
                  : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-stone)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Briefcase className="h-3.5 w-3.5" />
              <span>Career &amp; Degrees</span>
            </button>
          </div>
        </KineticHeading>

        <div ref={ledgerBodyRef}>
        <AnimatePresence mode="wait">
          {activeTab === 'georj' && (
            <motion.div
              key="georj"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32 }}
              onMouseLeave={() => setPreviewData(null)}
              className="divide-y border-y"
              style={{ borderColor: 'var(--hairline)' }}
            >
              {PORTFOLIO_DATA.georjPublications.map((pub, idx) => {
                const isOpen = expandedId === pub.id;
                return (
                  <article
                    key={pub.id}
                    onMouseEnter={() =>
                      setPreviewData({ image: pub.image, tag: pub.kind, sub: 'GEORJ · Kerala' })
                    }
                    onMouseMove={handleRowPointerMove}
                    className="group transition-colors duration-300 hover:bg-[var(--bg-pure)]"
                    data-cursor="READ"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        soundEngine.playTick();
                        setExpandedId(isOpen ? null : pub.id);
                      }}
                      className="flex w-full flex-col gap-3 px-3 py-6 text-left md:grid md:grid-cols-12 md:items-center md:gap-6 md:px-6 md:py-7"
                    >
                      <div className="flex items-center gap-3 md:col-span-3">
                        <span className="font-editorial-mono text-xs tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                          0{idx + 1}
                        </span>
                        <span
                          className="rounded-full border px-2.5 py-0.5 font-editorial-mono text-[10px] uppercase tracking-wider"
                          style={{
                            borderColor: 'var(--hairline-strong)',
                            color: 'var(--accent-vermilion)',
                          }}
                        >
                          {pub.kind}
                        </span>
                      </div>

                      <div className="md:col-span-7">
                        <h3 className="font-editorial-display text-xl font-medium text-[var(--ink-primary)] transition-transform duration-300 group-hover:translate-x-1.5 md:text-2xl">
                          {pub.title}
                        </h3>
                        <p className="mt-1 text-xs md:text-sm" style={{ color: 'var(--ink-muted)' }}>
                          {pub.journal}
                        </p>
                      </div>

                      <div className="flex items-center justify-end md:col-span-2">
                        <span
                          className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-transform duration-300"
                          style={{
                            borderColor: 'var(--hairline-strong)',
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                          }}
                        >
                          <ChevronDown className="h-4 w-4" />
                        </span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-1 gap-6 px-3 pb-7 pt-1 md:grid-cols-12 md:px-6">
                            <div className="md:col-span-3">
                              <span className="font-editorial-mono text-[11px] uppercase text-[var(--ink-muted)]">
                                International Journal
                              </span>
                            </div>
                            <div className="md:col-span-9">
                              <p className="font-editorial-serif text-xl italic leading-relaxed text-[var(--ink-primary)]">
                                “{pub.abstract}”
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                );
              })}
            </motion.div>
          )}

          {activeTab === 'conferences' && (
            <motion.div
              key="conferences"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32 }}
              onMouseLeave={() => setPreviewData(null)}
            >
              {/* Sub-filter by International / National / State Level */}
              <div className="mb-6 flex flex-wrap items-center gap-2">
                {(['All', 'International', 'National', 'State Level'] as const).map((lvl) => {
                  const active = confFilter === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => {
                        soundEngine.playTick();
                        setConfFilter(lvl);
                      }}
                      className={`rounded-full border px-3.5 py-1.5 font-editorial-mono text-[11px] uppercase tracking-wider transition-colors ${
                        active
                          ? 'border-[var(--accent-vermilion)] bg-[var(--accent-vermilion)] text-[var(--bg-pure)]'
                          : 'border-[var(--hairline-strong)] bg-[var(--bg-pure)] text-[var(--ink-secondary)] hover:border-[var(--ink-primary)]'
                      }`}
                    >
                      {lvl}
                    </button>
                  );
                })}
              </div>

              <div className="divide-y border-y" style={{ borderColor: 'var(--hairline)' }}>
                {filteredConferences.map((paper) => (
                  <article
                    key={`${paper.sl}-${paper.title}`}
                    onMouseEnter={() =>
                      setPreviewData({ image: paper.image, tag: paper.level, sub: paper.date })
                    }
                    onMouseMove={handleRowPointerMove}
                    className="group grid grid-cols-1 gap-3 px-3 py-5 transition-colors hover:bg-[var(--bg-pure)] md:grid-cols-12 md:items-center md:gap-5 md:px-6"
                  >
                    <div className="flex items-center gap-3 md:col-span-2">
                      <span className="font-editorial-mono text-xs tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                        #{paper.sl}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 font-editorial-mono text-[10px] uppercase tracking-wider"
                        style={{
                          backgroundColor:
                            paper.level === 'International' ? 'var(--accent-vermilion-soft)' : 'var(--bg-stone)',
                          color: paper.level === 'International' ? 'var(--accent-vermilion)' : 'var(--ink-primary)',
                        }}
                      >
                        {paper.level}
                      </span>
                    </div>

                    <div className="md:col-span-7">
                      <h3 className="font-editorial-display text-lg font-medium text-[var(--ink-primary)] md:text-xl">
                        {paper.title}
                      </h3>
                      <p className="mt-1 text-xs md:text-sm" style={{ color: 'var(--ink-secondary)' }}>
                        {paper.organizer}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 md:col-span-3 md:justify-end">
                      <span className="font-editorial-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {paper.date}
                      </span>
                      <span
                        className="rounded-full border px-2.5 py-0.5 font-editorial-mono text-[10px] uppercase"
                        style={{ borderColor: 'var(--hairline)', color: 'var(--ink-secondary)' }}
                      >
                        {paper.program}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'career' && (
            <motion.div
              key="career"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32 }}
              className="grid grid-cols-1 gap-8 lg:grid-cols-12"
            >
              {/* Teaching Journey */}
              <div className="space-y-5 lg:col-span-6">
                <h3 className="flex items-center gap-2 font-editorial-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  <Briefcase className="h-4 w-4" style={{ color: 'var(--accent-vermilion)' }} />
                  Teaching Appointments
                </h3>
                {PORTFOLIO_DATA.careerTimeline.map((item) => (
                  <article
                    key={item.institution}
                    className="rounded-3xl border p-7"
                    style={{ backgroundColor: 'var(--bg-pure)', borderColor: 'var(--hairline)' }}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span
                        className="rounded-full px-3 py-1 font-editorial-mono text-[11px] font-medium"
                        style={{
                          backgroundColor: 'var(--accent-vermilion-soft)',
                          color: 'var(--accent-vermilion)',
                        }}
                      >
                        {item.period}
                      </span>
                      <span className="font-editorial-mono text-[11px] uppercase text-[var(--ink-muted)]">
                        {item.tag}
                      </span>
                    </div>
                    <h4 className="font-editorial-display text-xl font-semibold text-[var(--ink-primary)]">
                      {item.role}
                    </h4>
                    <p className="mt-1 text-sm font-medium" style={{ color: 'var(--ink-secondary)' }}>
                      {item.institution}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                      {item.summary}
                    </p>
                  </article>
                ))}
              </div>

              {/* Educational Qualifications */}
              <div className="space-y-5 lg:col-span-6">
                <h3 className="flex items-center gap-2 font-editorial-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                  <GraduationCap className="h-4 w-4" style={{ color: 'var(--accent-vermilion)' }} />
                  Educational Qualifications
                </h3>
                <div
                  className="divide-y rounded-3xl border"
                  style={{ backgroundColor: 'var(--bg-pure)', borderColor: 'var(--hairline)' }}
                >
                  {PORTFOLIO_DATA.qualifications.map((q) => (
                    <div key={`${q.degree}-${q.year}`} className="flex items-start justify-between gap-4 p-5">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-editorial-display text-lg font-semibold text-[var(--ink-primary)]">
                            {q.degree}
                          </span>
                          <span className="rounded-full bg-[var(--bg-stone)] px-2.5 py-0.5 font-editorial-mono text-[10px] text-[var(--ink-secondary)]">
                            {q.medium} Medium
                          </span>
                        </div>
                        <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                          {q.college}
                        </p>
                        <p className="mt-0.5 text-xs" style={{ color: 'var(--ink-muted)' }}>
                          {q.university} · {q.year}
                        </p>
                      </div>
                      <span
                        className="shrink-0 font-editorial-mono text-sm font-semibold tabular-nums"
                        style={{ color: 'var(--accent-vermilion)' }}
                      >
                        {q.percentage}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

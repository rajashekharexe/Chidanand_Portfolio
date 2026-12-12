import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Feather, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { KineticHeading } from './KineticHeading';
import { TiltFrame } from './TiltFrame';
import { soundEngine } from '../utils/soundEngine';

export function LiteraryCanonSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const authors = PORTFOLIO_DATA.literaryCanon;
  const activeAuthor = authors[selectedIdx] ?? authors[0];
  const poems = PORTFOLIO_DATA.georjPublications.filter((p) => p.kind === 'Poem');

  return (
    <section
      id="canon"
      className="offscreen-section relative border-t py-24 md:py-36"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="atelier-container">
        <KineticHeading className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span
                className="font-editorial-mono text-xs tracking-[0.2em] uppercase"
                style={{ color: 'var(--accent-vermilion)' }}
              >
                03 / Literary Canon &amp; Original Verse
              </span>
              <span className="h-px w-16" style={{ backgroundColor: 'var(--hairline-strong)' }} />
            </div>

            <h2 className="text-section-scale font-editorial-display font-medium text-[var(--ink-primary)]">
              Literature, Criticism &amp;{' '}
              <span className="font-editorial-serif font-normal italic" style={{ color: 'var(--accent-vermilion)' }}>
                Poetry
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed md:text-base" style={{ color: 'var(--ink-secondary)' }}>
            Select any author from Prof. Chidanand Navi&apos;s seminar scholarship to explore the critical lens—alongside his original GEORJ verse broadsides.
          </p>
        </KineticHeading>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Interactive Literary Canon Matrix (7 cols) */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {authors.map((item, idx) => {
                const isSelected = idx === selectedIdx;
                const yearShort = item.date.slice(-4);
                const levelShort = item.level.replace(' Level', '');
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playTick();
                      setSelectedIdx(idx);
                    }}
                    className={`rounded-2xl border p-4 text-left transition-[border-color,box-shadow] duration-200 ${
                      isSelected
                        ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-pure)] shadow-md'
                        : 'border-[var(--hairline)] bg-[var(--bg-pure)] text-[var(--ink-primary)] hover:border-[var(--hairline-strong)]'
                    }`}
                  >
                    <span
                      className="block whitespace-nowrap font-editorial-mono text-[10px] uppercase tracking-wider"
                      style={{ color: isSelected ? 'oklch(82% 0.08 45)' : 'var(--accent-vermilion)' }}
                    >
                      {levelShort} · {yearShort}
                    </span>
                    <span className="mt-1 block font-editorial-display text-base font-semibold">
                      {item.author}
                    </span>
                    <span
                      className="mt-0.5 block truncate text-xs"
                      style={{ color: isSelected ? 'oklch(85% 0.01 90)' : 'var(--ink-muted)' }}
                    >
                      {item.work}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Critical Study Spotlight Plate */}
            <TiltFrame maxTilt={4}>
              <div
                aria-live="polite"
                className="relative overflow-hidden rounded-[28px] border p-8 md:p-10"
                style={{
                  backgroundColor: 'var(--bg-pure)',
                  borderColor: 'var(--hairline-strong)',
                  boxShadow: '0 24px 65px -32px oklch(15% 0.02 260 / 0.14)',
                }}
              >
                {/* Decorative Subtle Geometric Literary Constellation SVG */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 opacity-15"
                >
                  <circle cx="100" cy="100" r="76" fill="none" stroke="var(--accent-bronze)" strokeWidth="0.8" />
                  <circle cx="100" cy="100" r="46" fill="none" stroke="var(--accent-vermilion)" strokeWidth="0.8" strokeDasharray="3 4" />
                  <line x1="20" y1="100" x2="180" y2="100" stroke="var(--hairline-strong)" strokeWidth="0.6" />
                  <line x1="100" y1="20" x2="100" y2="180" stroke="var(--hairline-strong)" strokeWidth="0.6" />
                </svg>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeAuthor.id}
                    initial={{ opacity: 0.2, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0.2, y: -6 }}
                    transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="relative z-10"
                  >
                    <div className="mb-5 flex flex-wrap items-center gap-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-editorial-mono text-[10.5px] uppercase tracking-wider"
                        style={{
                          backgroundColor: 'var(--accent-vermilion-soft)',
                          color: 'var(--accent-vermilion)',
                        }}
                      >
                        <BookOpen className="h-3 w-3" />
                        {activeAuthor.theme}
                      </span>
                      <span className="font-editorial-mono text-[11px] text-[var(--ink-muted)]">
                        {activeAuthor.date}
                      </span>
                    </div>

                    <h3 className="font-editorial-serif text-2xl font-semibold italic leading-snug text-[var(--ink-primary)] md:text-3xl">
                      “{activeAuthor.paperTitle}”
                    </h3>

                    <p className="mt-4 text-sm leading-relaxed md:text-base" style={{ color: 'var(--ink-secondary)' }}>
                      {activeAuthor.insight}
                    </p>

                    <div
                      className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                      style={{ borderColor: 'var(--hairline)' }}
                    >
                      <span className="font-editorial-mono text-[11px] text-[var(--ink-muted)]">
                        Presented at: <strong className="font-medium text-[var(--ink-primary)]">{activeAuthor.venue}</strong>
                      </span>
                      <span className="font-editorial-mono text-[10.5px] uppercase tracking-widest" style={{ color: 'var(--accent-bronze)' }}>
                        {activeAuthor.level} Symposium
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </TiltFrame>
          </div>

          {/* Right: Original GEORJ Verse Broadside Plates (5 cols) */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {poems.map((poem, index) => (
              <TiltFrame key={poem.id} maxTilt={5}>
                <article
                  className="relative flex flex-col justify-between rounded-[28px] border p-7 md:p-8"
                  style={{
                    backgroundColor: index === 0 ? 'var(--bg-stone)' : 'var(--bg-pure)',
                    borderColor: 'var(--hairline)',
                  }}
                  data-cursor="VERSE"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1.5 font-editorial-mono text-[10.5px] uppercase tracking-[0.18em]" style={{ color: 'var(--accent-vermilion)' }}>
                        <Feather className="h-3.5 w-3.5" />
                        Published Poem · GEORJ Kerala
                      </span>
                      <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--accent-bronze)' }} />
                    </div>

                    <h3 className="font-editorial-serif text-2xl font-medium italic text-[var(--ink-primary)] md:text-3xl">
                      {poem.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {poem.abstract}
                    </p>
                  </div>

                  <div
                    className="mt-6 flex items-center justify-between border-t pt-4 font-editorial-mono text-[10.5px] uppercase tracking-wider"
                    style={{ borderColor: 'var(--hairline-strong)', color: 'var(--ink-muted)' }}
                  >
                    <span>Author: Chidanand Navi</span>
                    <span>Folio No. 0{index + 4}</span>
                  </div>
                </article>
              </TiltFrame>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { BookOpen, Check, Copy, Feather, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { KineticHeading } from './KineticHeading';
import { TiltFrame } from './TiltFrame';
import { useToast } from './ToastProvider';
import { soundEngine } from '../utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);

export function LiteraryCanonSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const constellationGroupRef = useRef<SVGGElement>(null);
  const { showToast } = useToast();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [copiedCitation, setCopiedCitation] = useState(false);
  const authors = PORTFOLIO_DATA.literaryCanon;
  const activeAuthor = authors[selectedIdx] ?? authors[0];
  const poems = PORTFOLIO_DATA.georjPublications.filter((p) => p.kind === 'Poem');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.canon-author-btn', {
        y: 18,
        opacity: 0,
        duration: 0.58,
        stagger: 0.045,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.canon-matrix',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.canon-spotlight', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        delay: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.canon-matrix',
          start: 'top 86%',
          once: true,
        },
      });

      gsap.from('.georj-poem-card', {
        y: 26,
        opacity: 0,
        duration: 0.74,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.canon-poems',
          start: 'top 86%',
          once: true,
        },
      });

      if (constellationGroupRef.current) {
        gsap.to(constellationGroupRef.current, {
          rotation: 48,
          svgOrigin: '100 100',
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCopyCitation = async () => {
    const citation = `Navi, Chidanand. "${activeAuthor.paperTitle}." ${activeAuthor.venue}, ${activeAuthor.date} (${activeAuthor.level}).`;
    try {
      await navigator.clipboard.writeText(citation);
      soundEngine.playChord([587.33, 739.99], 0.14);
      setCopiedCitation(true);
      showToast('MLA Citation Copied', `${activeAuthor.author} · ${activeAuthor.date}`);
      window.setTimeout(() => setCopiedCitation(false), 2200);
    } catch {
      setCopiedCitation(false);
    }
  };

  return (
    <section
      id="canon"
      ref={sectionRef}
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
            <div className="canon-matrix grid grid-cols-2 gap-2.5 sm:grid-cols-3">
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
                      setCopiedCitation(false);
                    }}
                    className={`canon-author-btn group rounded-2xl border p-4 text-left transition-[border-color,box-shadow,transform] duration-200 active:scale-[0.98] ${
                      isSelected
                        ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-pure)] shadow-md'
                        : 'border-[var(--hairline)] bg-[var(--bg-pure)] text-[var(--ink-primary)] hover:-translate-y-0.5 hover:border-[var(--hairline-strong)]'
                    }`}
                  >
                    <span
                      className="block whitespace-nowrap font-editorial-mono text-[10px] uppercase tracking-wider"
                      style={{ color: isSelected ? 'oklch(82% 0.10 255)' : 'var(--accent-vermilion)' }}
                    >
                      {levelShort} · {yearShort}
                    </span>
                    <span className="mt-1 block font-editorial-display text-base font-semibold">
                      {item.author}
                    </span>
                    <span
                      className="mt-0.5 block truncate text-xs"
                      style={{ color: isSelected ? 'oklch(86% 0.01 255)' : 'var(--ink-muted)' }}
                    >
                      {item.work}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Critical Study Spotlight Plate */}
            <div className="canon-spotlight">
            <TiltFrame maxTilt={4}>
              <div
                aria-live="polite"
                className="relative overflow-clip rounded-[28px] border p-8 md:p-10"
                style={{
                  backgroundColor: 'var(--bg-pure)',
                  borderColor: 'var(--hairline-strong)',
                  boxShadow: '0 24px 65px -32px oklch(15% 0.02 260 / 0.14)',
                }}
              >
                {/* Animated Rotating Geometric Literary Constellation */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 opacity-20 transition-transform duration-700 ease-out"
                  style={{ transform: `rotate(${selectedIdx * 36}deg)` }}
                >
                  <g ref={constellationGroupRef}>
                    <circle cx="100" cy="100" r="76" fill="none" stroke="var(--accent-bronze)" strokeWidth="0.9" />
                    <circle cx="100" cy="100" r="46" fill="none" stroke="var(--accent-vermilion)" strokeWidth="0.9" strokeDasharray="3 4" />
                    <circle cx="176" cy="100" r="3" fill="var(--accent-vermilion)" />
                    <circle cx="100" cy="24" r="2.5" fill="var(--accent-bronze)" />
                    <line x1="20" y1="100" x2="180" y2="100" stroke="var(--hairline-strong)" strokeWidth="0.6" />
                    <line x1="100" y1="20" x2="100" y2="180" stroke="var(--hairline-strong)" strokeWidth="0.6" />
                  </g>
                </svg>

                <motion.div
                  key={activeAuthor.id}
                  initial={{ opacity: 0.25, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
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

                    <button
                      type="button"
                      onClick={handleCopyCitation}
                      data-cursor="COPY"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-canvas)] px-3 py-1 font-editorial-mono text-[10.5px] uppercase tracking-wider text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
                    >
                      {copiedCitation ? (
                        <>
                          <Check className="h-3 w-3" style={{ color: 'var(--accent-vermilion)' }} />
                          <span style={{ color: 'var(--accent-vermilion)' }}>Citation Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy Citation</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              </div>
            </TiltFrame>
            </div>
          </div>

          {/* Right: Original GEORJ Verse Broadside Plates with Silk Bookmark Ribbon (5 cols) */}
          <div className="canon-poems flex flex-col gap-5 lg:col-span-5">
            {poems.map((poem, index) => (
              <div key={poem.id} className="georj-poem-card">
              <TiltFrame maxTilt={5}>
                <article
                  className="group relative flex flex-col justify-between overflow-clip rounded-[28px] border p-7 md:p-8"
                  style={{
                    backgroundColor: index === 0 ? 'var(--bg-stone)' : 'var(--bg-pure)',
                    borderColor: 'var(--hairline)',
                  }}
                  data-cursor="VERSE"
                >
                  {/* Tactile Silk Bookmark Ribbon Accent */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-6 top-0 h-5 w-3 rounded-b-sm transition-[height] duration-300 ease-out group-hover:h-8"
                    style={{ backgroundColor: 'var(--accent-vermilion)' }}
                  />

                  <div>
                    <div className="mb-4 flex items-center justify-between pr-6">
                      <span className="inline-flex items-center gap-1.5 font-editorial-mono text-[10.5px] uppercase tracking-[0.18em]" style={{ color: 'var(--accent-vermilion)' }}>
                        <Feather className="h-3.5 w-3.5" />
                        Published Poem · GEORJ Kerala
                      </span>
                      <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" style={{ color: 'var(--accent-bronze)' }} />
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
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

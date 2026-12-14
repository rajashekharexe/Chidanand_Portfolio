import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { KineticHeading } from './KineticHeading';
import { TiltFrame } from './TiltFrame';

gsap.registerPlugin(ScrollTrigger);

export function PhilosophySection() {
  const containerRef = useRef<HTMLElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>('.philosophy-card'));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-index') ?? '0');
            setActiveIndex(idx);
          }
        }
      },
      { rootMargin: '-38% 0px -42% 0px' }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (portraitImgRef.current) {
        gsap.fromTo(
          portraitImgRef.current,
          { clipPath: 'inset(10% 0% 10% 0% round 16px)', scale: 1.09 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 16px)',
            scale: 1,
            duration: 1.05,
            ease: 'expo.out',
            clearProps: 'clipPath,transform',
            scrollTrigger: {
              trigger: portraitImgRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.philosophy-card').forEach((card) => {
        gsap.from(card, {
          y: 26,
          opacity: 0,
          scale: 0.985,
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentPillar = PORTFOLIO_DATA.philosophy[activeIndex] ?? PORTFOLIO_DATA.philosophy[0];

  return (
    <section
      id="philosophy"
      ref={containerRef}
      className="offscreen-section relative py-24 md:py-36"
      style={{ backgroundColor: 'var(--bg-canvas)' }}
    >
      <div className="atelier-container grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        {/* Sticky Left Exhibition Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-20">
            <KineticHeading>
              <div className="mb-2.5 flex items-center gap-3">
                <span
                  className="font-editorial-mono text-xs tracking-[0.2em] uppercase"
                  style={{ color: 'var(--accent-vermilion)' }}
                >
                  01 / Teaching Ethos
                </span>
                <span className="h-px flex-1" style={{ backgroundColor: 'var(--hairline-strong)' }} />
              </div>

              <h2 className="text-section-scale mb-3 font-editorial-display font-medium text-[var(--ink-primary)]">
                Building From{' '}
                <span className="font-editorial-serif font-normal italic" style={{ color: 'var(--accent-vermilion)' }}>
                  Zero Level
                </span>
              </h2>

              <p className="mb-5 max-w-md text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                A decade across rural residential classrooms, degree colleges, and autonomous BBA/BCA programs—guided by one conviction: better ideas build a brighter future.
              </p>
            </KineticHeading>

            {/* Studio Portrait with "Better Ideas Build a Brighter Future" Framed Backdrop */}
            <TiltFrame maxTilt={4}>
              <div
                className="max-w-[340px] overflow-hidden rounded-3xl border p-2.5 shadow-[0_24px_55px_-28px_oklch(20%_0.02_75_/_0.16)]"
                style={{
                  backgroundColor: 'var(--bg-pure)',
                  borderColor: 'var(--hairline)',
                }}
                data-cursor="ETHOS"
              >
                <div className="relative aspect-[1/1] overflow-hidden rounded-2xl bg-[var(--bg-stone)]">
                  <img
                    ref={portraitImgRef}
                    src={PORTFOLIO_DATA.identity.portraitStudio}
                    alt="Prof. Chidanand Navi standing beside bookshelves and framed Better Ideas Build a Brighter Future quote"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_12%] transition-transform duration-700 hover:scale-[1.03]"
                  />
                  <div
                    className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl border px-4 py-2.5"
                    style={{
                      backgroundColor: 'oklch(100% 0 0 / 0.94)',
                      borderColor: 'var(--hairline)',
                    }}
                  >
                    <div className="flex items-center gap-2.5">
                      <Compass className="h-4 w-4" style={{ color: 'var(--accent-vermilion)' }} />
                      <span className="font-editorial-display text-xs font-semibold text-[var(--ink-primary)]">
                        {currentPillar.principle}
                      </span>
                    </div>
                    <span className="font-editorial-mono text-[11px] tabular-nums" style={{ color: 'var(--ink-muted)' }}>
                      {currentPillar.index} / 04
                    </span>
                  </div>
                </div>
              </div>
            </TiltFrame>
          </div>
        </div>

        {/* Scrolling Pedagogical Pillars */}
        <div className="philosophy-list flex flex-col gap-8 lg:col-span-7">
          {PORTFOLIO_DATA.philosophy.map((pillar, index) => {
            const isActive = index === activeIndex;
            return (
              <article
                key={pillar.id}
                data-index={index}
                className="philosophy-card group rounded-3xl border p-8 transition-all duration-500 md:p-11"
                style={{
                  backgroundColor: isActive ? 'var(--bg-pure)' : 'color-mix(in oklch, var(--bg-pure) 58%, transparent)',
                  borderColor: isActive ? 'var(--hairline-strong)' : 'var(--hairline)',
                  boxShadow: isActive ? '0 24px 60px -30px oklch(15% 0.02 260 / 0.14)' : 'none',
                }}
              >
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-full font-editorial-mono text-xs font-medium transition-colors"
                      style={{
                        backgroundColor: isActive ? 'var(--accent-vermilion)' : 'var(--bg-stone)',
                        color: isActive ? 'var(--bg-pure)' : 'var(--ink-secondary)',
                      }}
                    >
                      {pillar.index}
                    </span>
                    <span className="font-editorial-mono text-[11px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                      {pillar.latinSubtitle}
                    </span>
                  </div>
                  <span
                    className="rounded-full border px-3 py-1 font-editorial-mono text-[10px] tracking-[0.14em] uppercase"
                    style={{
                      borderColor: 'var(--hairline)',
                      color: 'var(--ink-secondary)',
                      backgroundColor: 'var(--bg-canvas)',
                    }}
                  >
                    {pillar.metricsTag}
                  </span>
                </div>

                <h3 className="mb-4 font-editorial-display text-2xl font-semibold tracking-tight text-[var(--ink-primary)] md:text-3xl">
                  {pillar.title}
                </h3>

                <p className="mb-7 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {pillar.summary}
                </p>

                <div
                  className="rounded-2xl border-l-2 p-5"
                  style={{
                    backgroundColor: 'var(--bg-stone)',
                    borderColor: isActive ? 'var(--accent-vermilion)' : 'var(--hairline-strong)',
                  }}
                >
                  <span className="mb-1.5 block font-editorial-mono text-[10px] tracking-[0.18em] uppercase text-[var(--ink-muted)]">
                    Classroom Lens
                  </span>
                  <p className="font-editorial-serif text-xl italic leading-snug text-[var(--ink-primary)]">
                    {pillar.socraticPrompt}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

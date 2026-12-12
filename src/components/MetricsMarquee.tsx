import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function MetricsMarquee() {
  const metricsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>('.metric-counter');
      counters.forEach((el) => {
        const target = Number(el.dataset.target ?? '0');
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: metricsRef.current,
            start: 'top 86%',
            once: true,
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val).toLocaleString('en-US');
          },
        });
      });

      gsap.from('.metric-cell', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: metricsRef.current,
          start: 'top 86%',
          once: true,
        },
      });
    }, metricsRef);

    return () => ctx.revert();
  }, []);

  const marqueeItems = [
    ...PORTFOLIO_DATA.identity.marqueeKeywords,
    ...PORTFOLIO_DATA.identity.marqueeKeywords,
  ];

  return (
    <section aria-label="Academic Milestones & Disciplines" style={{ backgroundColor: 'var(--bg-pure)' }}>
      <div
        className="marquee-wrapper overflow-hidden border-y py-5"
        style={{
          borderColor: 'var(--hairline)',
          backgroundColor: 'var(--bg-stone)',
        }}
      >
        <div className="marquee-track items-center gap-10">
          {marqueeItems.map((word, index) => (
            <div key={`${word}-${index}`} className="flex items-center gap-10">
              <span className="font-editorial-serif text-2xl italic tracking-tight text-[var(--ink-primary)] md:text-3xl">
                {word}
              </span>
              <span
                aria-hidden="true"
                className="font-editorial-mono text-xs"
                style={{ color: 'var(--accent-vermilion)' }}
              >
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>

      <div ref={metricsRef} className="atelier-container py-16 md:py-20">
        <div
          className="grid grid-cols-1 divide-y border-y sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4"
          style={{ borderColor: 'var(--hairline)' }}
        >
          {PORTFOLIO_DATA.metrics.map((m, idx) => (
            <div
              key={m.id}
              className="metric-cell flex flex-col justify-between px-4 py-8 sm:px-7"
              style={{ borderColor: 'var(--hairline)' }}
            >
              <span
                className="font-editorial-mono text-[11px] tracking-[0.2em] uppercase"
                style={{ color: 'var(--ink-muted)' }}
              >
                0{idx + 1} · Verified Record
              </span>

              <div className="my-5 flex items-baseline gap-1">
                <span
                  className="metric-counter font-editorial-display text-5xl font-semibold tracking-tight tabular-nums md:text-6xl"
                  data-target={m.value}
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {m.value.toLocaleString('en-US')}
                </span>
                {m.suffix && (
                  <span
                    className="font-editorial-serif text-4xl font-semibold italic"
                    style={{ color: 'var(--accent-vermilion)' }}
                  >
                    {m.suffix}
                  </span>
                )}
              </div>

              <div>
                <h2 className="font-editorial-display text-base font-semibold text-[var(--ink-primary)]">
                  {m.label}
                </h2>
                <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {m.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

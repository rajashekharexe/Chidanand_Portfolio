import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PORTFOLIO_DATA } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export function MetricsMarquee() {
  const metricsRef = useRef<HTMLDivElement>(null);
  const marqueeWrapRef = useRef<HTMLDivElement>(null);
  const marqueeDriftRef = useRef<HTMLDivElement>(null);
  const [marqueeVisible, setMarqueeVisible] = useState(true);

  useEffect(() => {
    const wrap = marqueeWrapRef.current;
    if (!wrap) return;
    const obs = new IntersectionObserver(
      (entries) => setMarqueeVisible(entries[0]?.isIntersecting ?? true),
      { threshold: 0.01 }
    );
    obs.observe(wrap);
    return () => obs.disconnect();
  }, []);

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
          duration: 1.5,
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
        duration: 0.75,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: metricsRef.current,
          start: 'top 86%',
          once: true,
        },
      });

      if (marqueeDriftRef.current && marqueeWrapRef.current) {
        gsap.fromTo(
          marqueeDriftRef.current,
          { x: 0 },
          {
            x: -140,
            ease: 'none',
            scrollTrigger: {
              trigger: marqueeWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          }
        );
      }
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
        ref={marqueeWrapRef}
        className="marquee-wrapper overflow-hidden border-y py-5"
        style={{
          borderColor: 'var(--hairline)',
          backgroundColor: 'var(--bg-stone)',
        }}
      >
        <div ref={marqueeDriftRef} className="will-change-transform">
        <div
          className="marquee-track items-center gap-10"
          style={{ animationPlayState: marqueeVisible ? 'running' : 'paused' }}
        >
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

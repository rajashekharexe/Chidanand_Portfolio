import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { KineticHeading } from './KineticHeading';
import { TiltFrame } from './TiltFrame';

gsap.registerPlugin(ScrollTrigger);

export function TeachingOdysseySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackLineRef = useRef<HTMLDivElement>(null);
  const campusFrameRef = useRef<HTMLDivElement>(null);
  const campusImgRef = useRef<HTMLImageElement>(null);
  const [activeStep, setActiveStep] = useState(PORTFOLIO_DATA.odysseySteps.length - 1);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (trackLineRef.current) {
        gsap.fromTo(
          trackLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.odyssey-list',
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: true,
            },
          }
        );
      }

      if (campusFrameRef.current) {
        gsap.fromTo(
          campusFrameRef.current,
          { clipPath: 'inset(8% 0% 8% 0% round 20px)', opacity: 0.3 },
          {
            clipPath: 'inset(0% 0% 0% 0% round 20px)',
            opacity: 1,
            duration: 1.0,
            ease: 'expo.out',
            clearProps: 'clipPath,opacity',
            scrollTrigger: {
              trigger: campusFrameRef.current,
              start: 'top 86%',
              once: true,
            },
          }
        );
      }

      if (campusImgRef.current) {
        gsap.fromTo(
          campusImgRef.current,
          { yPercent: -4 },
          {
            yPercent: 4,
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

      gsap.utils.toArray<HTMLElement>('.odyssey-node').forEach((node, idx) => {
        gsap.from(node, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: node,
            start: 'top 88%',
            once: true,
          },
        });

        ScrollTrigger.create({
          trigger: node,
          start: 'top 60%',
          end: 'bottom 40%',
          onEnter: () => setActiveStep(idx),
          onEnterBack: () => setActiveStep(idx),
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="odyssey"
      ref={sectionRef}
      className="offscreen-section relative border-t py-24 md:py-36"
      style={{
        backgroundColor: 'var(--bg-pure)',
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
                02 / Academic &amp; Teaching Odyssey
              </span>
              <span className="h-px w-16" style={{ backgroundColor: 'var(--hairline-strong)' }} />
            </div>

            <h2 className="text-section-scale font-editorial-display font-medium text-[var(--ink-primary)]">
              From Jamkhandi to{' '}
              <span className="font-editorial-serif font-normal italic" style={{ color: 'var(--accent-vermilion)' }}>
                Vijayapura
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed md:text-base" style={{ color: 'var(--ink-secondary)' }}>
            Five chapters spanning Kannada-medium scholarship, residential mentorship in Chandaragi, teacher training in Umadi, and autonomous degree faculty service.
          </p>
        </KineticHeading>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Timeline Nodes with Scroll-Scrubbed Brass Line */}
          <div className="odyssey-list relative pl-8 lg:col-span-7 md:pl-11">
            {/* Background Hairline Track */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-2.5 top-4 w-px md:left-3.5"
              style={{ backgroundColor: 'var(--hairline)' }}
            />
            {/* Animated Scrubbed Vermilion Line */}
            <div
              ref={trackLineRef}
              aria-hidden="true"
              className="absolute bottom-4 left-2.5 top-4 w-[1.5px] origin-top md:left-3.5"
              style={{ backgroundColor: 'var(--accent-vermilion)' }}
            />

            <div className="space-y-6">
              {PORTFOLIO_DATA.odysseySteps.map((step, idx) => {
                const isSelected = idx === activeStep;
                return (
                  <article
                    key={step.era}
                    onMouseEnter={() => setActiveStep(idx)}
                    onClick={() => setActiveStep(idx)}
                    className="odyssey-node relative cursor-pointer rounded-3xl border p-6 transition-all duration-300 md:p-7"
                    style={{
                      backgroundColor: isSelected ? 'var(--bg-canvas)' : 'var(--bg-pure)',
                      borderColor: isSelected ? 'var(--hairline-strong)' : 'var(--hairline)',
                      boxShadow: isSelected ? '0 20px 50px -28px oklch(15% 0.02 260 / 0.14)' : 'none',
                    }}
                  >
                    {/* Node Dot */}
                    <span
                      aria-hidden="true"
                      className="absolute -left-[27px] top-8 h-3 w-3 rounded-full border-2 transition-transform duration-300 md:-left-[35px]"
                      style={{
                        backgroundColor: isSelected ? 'var(--accent-vermilion)' : 'var(--bg-pure)',
                        borderColor: isSelected ? 'var(--accent-vermilion)' : 'var(--hairline-strong)',
                        transform: isSelected ? 'scale(1.25)' : 'scale(1)',
                      }}
                    />

                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="rounded-full px-3 py-0.5 font-editorial-mono text-[11px] font-medium"
                          style={{
                            backgroundColor: isSelected ? 'var(--accent-vermilion)' : 'var(--bg-stone)',
                            color: isSelected ? 'var(--bg-pure)' : 'var(--ink-primary)',
                          }}
                        >
                          {step.era}
                        </span>
                        <span className="inline-flex items-center gap-1 font-editorial-mono text-[11px] text-[var(--ink-muted)]">
                          <MapPin className="h-3 w-3" />
                          {step.place}
                        </span>
                      </div>
                      <span
                        className="font-editorial-mono text-[10px] uppercase tracking-wider"
                        style={{ color: 'var(--accent-bronze)' }}
                      >
                        {step.highlight}
                      </span>
                    </div>

                    <h3 className="font-editorial-display text-xl font-semibold text-[var(--ink-primary)] md:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-editorial-mono text-xs text-[var(--ink-muted)]">{step.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {step.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Sticky Tactile Campus Portrait Card */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <TiltFrame maxTilt={5}>
                <div
                  className="overflow-hidden rounded-[28px] border p-3 shadow-[0_28px_70px_-30px_oklch(20%_0.02_75_/_0.18)]"
                  style={{
                    backgroundColor: 'var(--bg-canvas)',
                    borderColor: 'var(--hairline)',
                  }}
                  data-cursor="CAMPUS"
                >
                  <div ref={campusFrameRef} className="relative aspect-[4/4.3] overflow-hidden rounded-[20px] bg-[var(--bg-stone)]">
                    <img
                      ref={campusImgRef}
                      src={PORTFOLIO_DATA.identity.portraitCampus}
                      alt="Prof. Chidanand Navi outdoors on campus"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full scale-[1.09] object-cover object-[50%_10%] will-change-transform"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
                      style={{
                        background:
                          'linear-gradient(to top, oklch(15% 0.015 260 / 0.78) 0%, transparent 100%)',
                      }}
                    />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-white/80">
                        Active Milestone · {PORTFOLIO_DATA.odysseySteps[activeStep]?.era}
                      </span>
                      <p className="mt-1 font-editorial-serif text-xl italic leading-snug">
                        {PORTFOLIO_DATA.odysseySteps[activeStep]?.title}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between px-2 pt-3 pb-1">
                    <span className="font-editorial-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-muted)]">
                      FIG. 03 — CAMPUS FIELDWORK
                    </span>
                    <span className="font-editorial-mono text-[10px] tracking-[0.16em] uppercase text-[var(--ink-secondary)]">
                      KARNATAKA &amp; MH
                    </span>
                  </div>
                </div>
              </TiltFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

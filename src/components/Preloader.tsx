import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

export function Preloader({ onComplete }: PreloaderProps) {
  const prefersReduced = useReducedMotion();
  const [progress, setProgress] = useState(prefersReduced ? 100 : 0);
  const [done, setDone] = useState(Boolean(prefersReduced));

  useEffect(() => {
    if (prefersReduced) {
      onComplete();
      return;
    }

    let frame = 0;
    const start = performance.now();
    const duration = 880;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setDone(true);
          onComplete();
        }, 120);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.77, 0, 0.175, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col justify-between px-6 py-8 md:px-14 md:py-12"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          <div className="flex items-center justify-between">
            <span
              className="font-editorial-mono text-xs tracking-[0.2em] uppercase"
              style={{ color: 'var(--ink-muted)' }}
            >
              Academic Portfolio · Vijayapura
            </span>
            <button
              type="button"
              onClick={() => {
                setDone(true);
                onComplete();
              }}
              className="font-editorial-mono text-xs tracking-[0.18em] uppercase transition-opacity hover:opacity-60"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Skip →
            </button>
          </div>

          <div className="my-auto flex flex-col items-start gap-5">
            <p
              className="font-editorial-serif text-3xl italic md:text-5xl"
              style={{ color: 'var(--ink-primary)' }}
            >
              Chidanand Navi<span style={{ color: 'var(--accent-vermilion)' }}>.</span>
            </p>
            <div
              className="h-[1px] w-full max-w-md overflow-hidden"
              style={{ backgroundColor: 'var(--hairline)' }}
            >
              <div
                className="h-full transition-[width] duration-75"
                style={{
                  width: `${progress}%`,
                  backgroundColor: 'var(--accent-vermilion)',
                }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between">
            <span
              className="font-editorial-mono text-xs tracking-[0.16em] uppercase"
              style={{ color: 'var(--ink-muted)' }}
            >
              M.A. English · M.Ed. · B.Ed.
            </span>
            <span
              className="font-editorial-display text-5xl font-medium tabular-nums md:text-7xl"
              style={{ color: 'var(--ink-primary)', letterSpacing: '-0.04em' }}
            >
              {String(progress).padStart(2, '0')}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

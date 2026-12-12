import { useEffect, useState } from 'react';
import { useSmoothScroll } from './SmoothScroll';

const CHAPTERS = [
  { id: 'hero', code: '00', label: 'Intro' },
  { id: 'philosophy', code: '01', label: 'Ethos' },
  { id: 'odyssey', code: '02', label: 'Journey' },
  { id: 'canon', code: '03', label: 'Literature' },
  { id: 'courses', code: '04', label: 'Courses' },
  { id: 'archive', code: '05', label: 'Archive' },
  { id: 'register', code: '06', label: 'Register' },
  { id: 'contact', code: '07', label: 'Connect' },
];

/**
 * Minimal architectural right-edge chapter index rail (visible on wide 2xl/xl screens).
 */
export function ChapterRail() {
  const { scrollTo } = useSmoothScroll();
  const [active, setActive] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -45% 0px' }
    );

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Chapter quick navigation"
      className="no-print fixed right-4 top-1/2 z-[50] hidden -translate-y-1/2 flex-col items-end gap-2.5 2xl:flex"
    >
      {CHAPTERS.map((ch) => {
        const isActive = active === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => scrollTo(`#${ch.id}`, ch.id === 'hero' ? 0 : -64)}
            aria-label={`Jump to ${ch.label}`}
            className="group flex items-center gap-2 py-0.5 text-right transition-opacity"
          >
            <span
              className={`font-editorial-mono text-[9.5px] tracking-[0.16em] uppercase transition-all duration-300 ${
                isActive
                  ? 'translate-x-0 opacity-100 text-[var(--accent-vermilion)]'
                  : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-80 text-[var(--ink-muted)]'
              }`}
            >
              {ch.label}
            </span>
            <span
              className="block rounded-full transition-all duration-300"
              style={{
                width: isActive ? '20px' : '8px',
                height: '2px',
                backgroundColor: isActive ? 'var(--accent-vermilion)' : 'var(--hairline-strong)',
              }}
            />
          </button>
        );
      })}
    </aside>
  );
}

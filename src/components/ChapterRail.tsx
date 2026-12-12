import { useSmoothScroll } from './SmoothScroll';

const CHAPTERS = [
  { id: 'hero', label: 'Intro' },
  { id: 'philosophy', label: 'Ethos' },
  { id: 'odyssey', label: 'Journey' },
  { id: 'canon', label: 'Literature' },
  { id: 'courses', label: 'Courses' },
  { id: 'archive', label: 'Archive' },
  { id: 'register', label: 'Register' },
  { id: 'contact', label: 'Connect' },
];

export function ChapterRail() {
  const { activeSection, scrollTo } = useSmoothScroll();

  return (
    <aside
      aria-label="Chapter quick navigation"
      className="no-print fixed right-4 top-1/2 z-[50] hidden -translate-y-1/2 flex-col items-end gap-2.5 2xl:flex"
    >
      {CHAPTERS.map((ch) => {
        const isActive = activeSection === ch.id;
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

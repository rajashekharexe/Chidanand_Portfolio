import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  ClipboardCheck,
  Compass,
  Feather,
  FileText,
  Mail,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useSmoothScroll } from './SmoothScroll';
import { useToast } from './ToastProvider';
import { soundEngine } from '../utils/soundEngine';

interface AcademicCommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenDossier: () => void;
}

interface CommandItem {
  id: string;
  group: 'Quick Actions' | 'Sections' | 'Courses' | 'Literature' | 'Scholarship';
  title: string;
  subtitle: string;
  keywords: string;
  icon: 'action' | 'section' | 'course' | 'author' | 'paper' | 'poem' | 'mail' | 'register' | 'cv';
  run: () => void;
}

export function AcademicCommandPalette({ open, onClose, onOpenDossier }: AcademicCommandPaletteProps) {
  const { scrollTo, setLocked } = useSmoothScroll();
  const { showToast } = useToast();
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocked(open);
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
    return () => setLocked(false);
  }, [open, setLocked]);

  const items = useMemo<CommandItem[]>(() => {
    const goSection = (id: string, label: string) => {
      soundEngine.playTick();
      onClose();
      window.setTimeout(() => scrollTo(`#${id}`, id === 'hero' ? 0 : -64), 60);
      showToast(`Navigated to ${label}`);
    };

    const actions: CommandItem[] = [
      {
        id: 'act-cv',
        group: 'Quick Actions',
        title: 'Open Printable Academic CV / Resume',
        subtitle: 'M.A. English, M.Ed., B.Ed. · Complete Faculty Dossier',
        keywords: 'cv resume pdf print qualifications degrees dossier',
        icon: 'cv',
        run: () => {
          soundEngine.playChime(587.33, 0.14);
          onClose();
          window.setTimeout(() => onOpenDossier(), 80);
        },
      },
      {
        id: 'act-email',
        group: 'Quick Actions',
        title: 'Copy Direct Faculty Email',
        subtitle: PORTFOLIO_DATA.identity.email,
        keywords: 'email mail contact copy address gmail',
        icon: 'mail',
        run: () => {
          void navigator.clipboard?.writeText(PORTFOLIO_DATA.identity.email);
          soundEngine.playChime(659.25, 0.12);
          showToast('Faculty Email Copied', PORTFOLIO_DATA.identity.email);
          onClose();
        },
      },
      {
        id: 'act-register',
        group: 'Quick Actions',
        title: 'Open Live Evaluation Register',
        subtitle: '30 IA + 70 Theory marks calculator & CSV export',
        keywords: 'marks evaluation register ia grades bba bca csv calculator',
        icon: 'register',
        run: () => goSection('register', 'Evaluation Register'),
      },
    ];

    const sections: CommandItem[] = [
      {
        id: 'sec-philosophy',
        group: 'Sections',
        title: '01 · Teaching Ethos & Philosophy',
        subtitle: 'Building From Zero Level · 4 Pedagogical Pillars',
        keywords: 'philosophy ethos zero level teaching pedagogy',
        icon: 'section',
        run: () => goSection('philosophy', 'Teaching Ethos'),
      },
      {
        id: 'sec-odyssey',
        group: 'Sections',
        title: '02 · Academic Journey & Career Timeline',
        subtitle: '10+ Years across Karnataka & Maharashtra institutions',
        keywords: 'journey timeline experience career bldea chandaragi umadi',
        icon: 'section',
        run: () => goSection('odyssey', 'Academic Journey'),
      },
      {
        id: 'sec-canon',
        group: 'Sections',
        title: '03 · Literature, Criticism & GEORJ Poetry',
        subtitle: 'Interactive author matrix & original verse broadsides',
        keywords: 'literature canon poetry criticism authors georj',
        icon: 'section',
        run: () => goSection('canon', 'Literary Canon'),
      },
      {
        id: 'sec-courses',
        group: 'Sections',
        title: '04 · Courses & Syllabi (BBA & BCA)',
        subtitle: 'English-I, English-III & Teacher Pedagogy',
        keywords: 'courses syllabus bba bca subjects english',
        icon: 'section',
        run: () => goSection('courses', 'Courses & Syllabi'),
      },
      {
        id: 'sec-archive',
        group: 'Sections',
        title: '05 · Publications, Papers & Degrees Archive',
        subtitle: '5 GEORJ works · 13 Conference & Seminar papers',
        keywords: 'archive papers conferences seminars publications degrees',
        icon: 'section',
        run: () => goSection('archive', 'Academic Archive'),
      },
      {
        id: 'sec-contact',
        group: 'Sections',
        title: '07 · Contact & Correspondence Atelier',
        subtitle: 'Direct campus coordinates, phone & inquiry form',
        keywords: 'contact phone campus vijayapura correspondence form',
        icon: 'mail',
        run: () => goSection('contact', 'Contact Atelier'),
      },
    ];

    const courses: CommandItem[] = PORTFOLIO_DATA.courses.map((course) => ({
      id: `course-${course.id}`,
      group: 'Courses',
      title: `${course.code} — ${course.title}`,
      subtitle: `${course.category} · ${course.level} · ${course.assessmentSplit}`,
      keywords: `${course.code} ${course.category} ${course.title} ${course.tagline} syllabus`,
      icon: 'course',
      run: () => goSection('courses', course.code),
    }));

    const authors: CommandItem[] = PORTFOLIO_DATA.literaryCanon.map((author) => ({
      id: `author-${author.id}`,
      group: 'Literature',
      title: `${author.author} — ${author.work}`,
      subtitle: `${author.theme} · ${author.level} (${author.date})`,
      keywords: `${author.author} ${author.work} ${author.paperTitle} ${author.theme}`,
      icon: 'author',
      run: () => goSection('canon', author.author),
    }));

    const georj: CommandItem[] = PORTFOLIO_DATA.georjPublications.map((pub) => ({
      id: `pub-${pub.id}`,
      group: 'Scholarship',
      title: pub.title,
      subtitle: `${pub.kind} · GEORJ Kerala`,
      keywords: `${pub.title} ${pub.kind} ${pub.abstract} georj kerala poem article`,
      icon: pub.kind === 'Poem' ? 'poem' : 'paper',
      run: () => goSection('archive', pub.kind),
    }));

    const conferences: CommandItem[] = PORTFOLIO_DATA.conferences.map((conf) => ({
      id: `conf-${conf.sl}`,
      group: 'Scholarship',
      title: conf.title,
      subtitle: `${conf.level} ${conf.program} · ${conf.date} · ${conf.organizer}`,
      keywords: `${conf.title} ${conf.level} ${conf.organizer} ${conf.year} ${conf.program}`,
      icon: 'paper',
      run: () => goSection('archive', 'Seminars & Papers'),
    }));

    return [...actions, ...sections, ...courses, ...authors, ...georj, ...conferences];
  }, [onClose, onOpenDossier, scrollTo, showToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return items.filter(
        (item) =>
          item.group === 'Quick Actions' ||
          item.group === 'Sections' ||
          item.group === 'Courses'
      );
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    return items
      .filter((item) => {
        const haystack = `${item.title} ${item.subtitle} ${item.keywords} ${item.group}`.toLowerCase();
        return tokens.every((t) => haystack.includes(t));
      })
      .slice(0, 14);
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].run();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, filtered, activeIndex]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector<HTMLElement>(`[data-cmd-index="${activeIndex}"]`);
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const renderIcon = (kind: CommandItem['icon']) => {
    const cls = 'h-4 w-4 shrink-0';
    switch (kind) {
      case 'cv':
        return <FileText className={cls} />;
      case 'mail':
        return <Mail className={cls} />;
      case 'register':
        return <ClipboardCheck className={cls} />;
      case 'course':
        return <BookOpen className={cls} />;
      case 'author':
        return <Sparkles className={cls} />;
      case 'poem':
        return <Feather className={cls} />;
      case 'paper':
        return <Award className={cls} />;
      default:
        return <Compass className={cls} />;
    }
  };

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Academic Quick Finder"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="no-print fixed inset-0 z-[120] flex items-start justify-center px-4 pt-[12vh] md:pt-[15vh]"
          style={{
            backgroundColor: 'oklch(14% 0.018 260 / 0.42)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-[24px] border shadow-[0_32px_90px_-30px_oklch(14%_0.02_260_/_0.35)]"
            style={{
              backgroundColor: 'var(--bg-pure)',
              borderColor: 'var(--hairline-strong)',
            }}
          >
            {/* Search Header */}
            <div
              className="flex items-center gap-3 border-b px-5 py-4"
              style={{ borderColor: 'var(--hairline)' }}
            >
              <Search className="h-4 w-4 shrink-0" style={{ color: 'var(--accent-vermilion)' }} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses, 13 papers, GEORJ poems, authors, or CV..."
                aria-label="Search Prof. Chidanand Navi's academic portfolio"
                className="w-full bg-transparent text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Academic Quick Finder"
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--hairline)] text-[var(--ink-muted)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results List */}
            <div
              ref={listRef}
              data-lenis-prevent
              className="max-h-[54vh] overflow-y-auto p-2.5 [scrollbar-width:thin] [scrollbar-color:var(--hairline-strong)_transparent]"
            >
              {filtered.length === 0 ? (
                <div className="px-4 py-12 text-center">
                  <p className="font-editorial-serif text-xl italic text-[var(--ink-primary)]">
                    No matching academic records found.
                  </p>
                  <p className="mt-1 font-editorial-mono text-xs text-[var(--ink-muted)]">
                    Try searching &ldquo;BBA&rdquo;, &ldquo;GEORJ&rdquo;, &ldquo;Arundhati&rdquo;, &ldquo;ELTAI&rdquo;, or &ldquo;CV&rdquo;.
                  </p>
                </div>
              ) : (
                <div className="space-y-1">
                  {filtered.map((item, idx) => {
                    const isSelected = idx === activeIndex;
                    const showGroupHeader = idx === 0 || filtered[idx - 1]?.group !== item.group;
                    return (
                      <div key={item.id}>
                        {showGroupHeader && (
                          <p className="px-3 pb-1.5 pt-2.5 font-editorial-mono text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
                            {item.group}
                          </p>
                        )}
                        <button
                          type="button"
                          data-cmd-index={idx}
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.run}
                          className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors"
                          style={{
                            backgroundColor: isSelected ? 'var(--bg-stone)' : 'transparent',
                          }}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <span
                              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors"
                              style={{
                                backgroundColor: isSelected ? 'var(--accent-vermilion)' : 'var(--bg-canvas)',
                                borderColor: isSelected ? 'var(--accent-vermilion)' : 'var(--hairline)',
                                color: isSelected ? 'var(--bg-pure)' : 'var(--accent-vermilion)',
                              }}
                            >
                              {renderIcon(item.icon)}
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-editorial-display text-sm font-medium text-[var(--ink-primary)]">
                                {item.title}
                              </p>
                              <p className="truncate text-xs text-[var(--ink-muted)]">
                                {item.subtitle}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 transition-opacity"
                            style={{
                              color: 'var(--accent-vermilion)',
                              opacity: isSelected ? 1 : 0.25,
                            }}
                          />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer Keyboard Hints */}
            <div
              className="flex items-center justify-between border-t px-5 py-2.5 font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted)]"
              style={{
                backgroundColor: 'var(--bg-canvas)',
                borderColor: 'var(--hairline)',
              }}
            >
              <span>↑↓ Navigate · ↵ Open · Esc Close</span>
              <span>Prof. Chidanand Navi · Index</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

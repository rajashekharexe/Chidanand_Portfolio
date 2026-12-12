import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, BookOpen, Building2, GraduationCap, Printer, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useSmoothScroll } from './SmoothScroll';

interface AcademicDossierModalProps {
  open: boolean;
  onClose: () => void;
}

export function AcademicDossierModal({ open, onClose }: AcademicDossierModalProps) {
  const { setLocked } = useSmoothScroll();

  useEffect(() => {
    setLocked(open);
    return () => setLocked(false);
  }, [open, setLocked]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="dossier-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 md:p-8"
          style={{
            backgroundColor: 'oklch(15% 0.015 260 / 0.48)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border p-6 shadow-2xl md:p-12"
            style={{
              backgroundColor: 'var(--bg-pure)',
              borderColor: 'var(--hairline)',
            }}
          >
            {/* Header */}
            <div
              className="mb-8 flex flex-wrap items-start justify-between gap-4 border-b pb-6"
              style={{ borderColor: 'var(--hairline)' }}
            >
              <div>
                <span
                  className="font-editorial-mono text-[11px] uppercase tracking-[0.2em]"
                  style={{ color: 'var(--accent-vermilion)' }}
                >
                  Curriculum Vitae · {PORTFOLIO_DATA.identity.qualificationsShort}
                </span>
                <h2
                  id="dossier-title"
                  className="mt-1 font-editorial-display text-3xl font-semibold text-[var(--ink-primary)] md:text-4xl"
                >
                  {PORTFOLIO_DATA.identity.fullName}
                </h2>
                <p className="mt-1 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {PORTFOLIO_DATA.identity.honorific} · {PORTFOLIO_DATA.identity.institution}
                </p>
                <p className="mt-1 font-editorial-mono text-xs" style={{ color: 'var(--ink-muted)' }}>
                  {PORTFOLIO_DATA.identity.email} · {PORTFOLIO_DATA.identity.phones.join(' / ')}
                </p>
              </div>

              <div className="no-print flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-strong)] px-4 py-2 text-xs font-medium transition-colors hover:bg-[var(--bg-stone)]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print / Save PDF</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Academic Dossier"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] transition-colors hover:bg-[var(--bg-stone)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {/* Academic Qualifications */}
              <div>
                <h3
                  className="mb-4 flex items-center gap-2 font-editorial-mono text-xs font-medium uppercase tracking-[0.16em]"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <GraduationCap className="h-4 w-4" style={{ color: 'var(--accent-vermilion)' }} />
                  Educational Qualifications
                </h3>
                <div className="space-y-3">
                  {PORTFOLIO_DATA.qualifications.map((item) => (
                    <div
                      key={`${item.degree}-${item.year}`}
                      className="rounded-2xl border p-4"
                      style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--hairline)' }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-editorial-mono text-[11px]" style={{ color: 'var(--accent-vermilion)' }}>
                          {item.year} · {item.medium}
                        </span>
                        <span className="font-editorial-mono text-xs font-semibold text-[var(--ink-primary)]">
                          {item.percentage}
                        </span>
                      </div>
                      <p className="mt-1 font-editorial-display text-base font-semibold text-[var(--ink-primary)]">
                        {item.degree}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--ink-secondary)' }}>
                        {item.college} ({item.university})
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Teaching Experience */}
              <div>
                <h3
                  className="mb-4 flex items-center gap-2 font-editorial-mono text-xs font-medium uppercase tracking-[0.16em]"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <Building2 className="h-4 w-4" style={{ color: 'var(--accent-vermilion)' }} />
                  Teaching Appointments
                </h3>
                <div className="space-y-4">
                  {PORTFOLIO_DATA.careerTimeline.map((app) => (
                    <div
                      key={app.institution}
                      className="rounded-2xl border p-4"
                      style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--hairline)' }}
                    >
                      <span className="font-editorial-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {app.period}
                      </span>
                      <p className="mt-1 font-editorial-display text-base font-semibold text-[var(--ink-primary)]">
                        {app.role}
                      </p>
                      <p className="text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
                        {app.institution}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
                        {app.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* GEORJ & Conference Summary */}
            <div
              className="mt-8 grid grid-cols-1 gap-8 border-t pt-8 md:grid-cols-2"
              style={{ borderColor: 'var(--hairline)' }}
            >
              <div>
                <h3
                  className="mb-4 flex items-center gap-2 font-editorial-mono text-xs font-medium uppercase tracking-[0.16em]"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <BookOpen className="h-4 w-4" style={{ color: 'var(--accent-vermilion)' }} />
                  GEORJ Journal Publications (Kerala)
                </h3>
                <ul className="space-y-2 text-sm" style={{ color: 'var(--ink-secondary)' }}>
                  {PORTFOLIO_DATA.georjPublications.map((pub) => (
                    <li
                      key={pub.id}
                      className="border-l-2 pl-3 font-editorial-serif text-base italic text-[var(--ink-primary)]"
                      style={{ borderColor: 'var(--hairline-strong)' }}
                    >
                      {pub.title} <span className="text-xs not-italic text-[var(--ink-muted)]">({pub.kind})</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3
                  className="mb-4 flex items-center gap-2 font-editorial-mono text-xs font-medium uppercase tracking-[0.16em]"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  <Award className="h-4 w-4" style={{ color: 'var(--accent-vermilion)' }} />
                  Profile, Skills &amp; Languages
                </h3>
                <ul className="space-y-2.5 text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {PORTFOLIO_DATA.strengthsAndProfile.map((s) => (
                    <li key={s.label}>
                      <strong className="font-medium text-[var(--ink-primary)]">{s.label}:</strong> {s.value}
                    </li>
                  ))}
                  <li>
                    <strong className="font-medium text-[var(--ink-primary)]">Languages:</strong>{' '}
                    {PORTFOLIO_DATA.identity.languages}
                  </li>
                  <li>
                    <strong className="font-medium text-[var(--ink-primary)]">Permanent Address:</strong>{' '}
                    {PORTFOLIO_DATA.identity.hometown}
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

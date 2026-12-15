import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Check, Copy, FileText, Globe2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { MagneticButton } from './MagneticButton';
import { useSmoothScroll } from './SmoothScroll';
import { useToast } from './ToastProvider';
import { KineticHeading } from './KineticHeading';
import { soundEngine } from '../utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);

interface ContactAtelierSectionProps {
  onOpenDossier: () => void;
}

export function ContactAtelierSection({ onOpenDossier }: ContactAtelierSectionProps) {
  const footerRef = useRef<HTMLElement>(null);
  const signatureRef = useRef<HTMLParagraphElement>(null);
  const { scrollTo } = useSmoothScroll();
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [istTime, setIstTime] = useState('');
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    purpose: 'Student Mentorship / BBA & BCA Guidance',
    message: '',
  });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-card', {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      if (signatureRef.current) {
        gsap.fromTo(
          signatureRef.current,
          { y: 26, opacity: 0.35 },
          {
            y: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: signatureRef.current,
              start: 'top 98%',
              end: 'bottom bottom',
              scrub: 0.4,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime('16:00 IST');
      }
    };
    updateClock();
    const id = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.identity.email);
      soundEngine.playChime(659.25, 0.1);
      setCopied(true);
      showToast('Faculty Email Copied', PORTFOLIO_DATA.identity.email);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    soundEngine.playChime(587.33, 0.16);
    setSubmitted(true);
  };

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="offscreen-section relative border-t pt-24 pb-10 md:pt-36"
      style={{
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="atelier-container">
        <div className="grid grid-cols-1 gap-14 pb-20 lg:grid-cols-12 lg:gap-16">
          {/* Left Correspondence & Coordinates */}
          <div className="lg:col-span-5">
            <KineticHeading>
              <div className="mb-4 flex items-center gap-3">
                <span
                  className="font-editorial-mono text-xs tracking-[0.2em] uppercase"
                  style={{ color: 'var(--accent-vermilion)' }}
                >
                  07 / Correspondence &amp; Campus
                </span>
                <span className="h-px w-14" style={{ backgroundColor: 'var(--hairline-strong)' }} />
              </div>

              <h2 className="text-section-scale mb-6 font-editorial-display font-medium text-[var(--ink-primary)]">
                Connect With{' '}
                <span className="font-editorial-serif font-normal italic" style={{ color: 'var(--accent-vermilion)' }}>
                  Faculty.
                </span>
              </h2>
            </KineticHeading>

            <p className="mb-8 text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              For BBA/BCA mentorship, literary seminar invitations, teacher-training workshops, or academic collaborations, reach Prof. Chidanand Navi directly below.
            </p>

            <div
              className="contact-card space-y-4 rounded-3xl border p-6"
              style={{
                backgroundColor: 'var(--bg-pure)',
                borderColor: 'var(--hairline)',
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4" style={{ borderColor: 'var(--hairline)' }}>
                <div className="flex min-w-0 items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-vermilion)' }} />
                  <div className="min-w-0">
                    <span className="block font-editorial-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${PORTFOLIO_DATA.identity.email}`}
                      className="block font-editorial-display text-sm font-medium whitespace-nowrap text-[var(--ink-primary)] hover:underline"
                    >
                      {PORTFOLIO_DATA.identity.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  data-cursor="COPY"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-1.5 font-editorial-mono text-[11px] transition-colors hover:border-[var(--ink-primary)]"
                  style={{
                    borderColor: 'var(--hairline-strong)',
                    color: copied ? 'var(--accent-vermilion)' : 'var(--ink-primary)',
                  }}
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="flex items-start gap-3 border-b pb-4" style={{ borderColor: 'var(--hairline)' }}>
                <Phone className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-vermilion)' }} />
                <div>
                  <span className="block font-editorial-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                    Faculty Phone
                  </span>
                  <span className="font-editorial-display text-sm font-medium text-[var(--ink-primary)]">
                    {PORTFOLIO_DATA.identity.phones.join('  /  ')}
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3 border-b pb-4" style={{ borderColor: 'var(--hairline)' }}>
                <Globe2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-vermilion)' }} />
                <div>
                  <span className="block font-editorial-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                    Languages Known
                  </span>
                  <span className="font-editorial-display text-sm font-medium text-[var(--ink-primary)]">
                    {PORTFOLIO_DATA.identity.languages}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent-vermilion)' }} />
                  <div>
                    <span className="block font-editorial-mono text-[10px] uppercase tracking-widest text-[var(--ink-muted)]">
                      Institution Campus
                    </span>
                    <span className="block font-editorial-display text-sm font-medium text-[var(--ink-primary)]">
                      {PORTFOLIO_DATA.identity.institutionShort}
                    </span>
                    <span className="block text-xs" style={{ color: 'var(--ink-muted)' }}>
                      {PORTFOLIO_DATA.identity.pinCode}
                    </span>
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--bg-stone)] px-3 py-1 font-editorial-mono text-[11px] tabular-nums text-[var(--ink-secondary)]">
                  {istTime}
                </span>
              </div>
            </div>

            <div className="mt-6">
              <button
                type="button"
                onClick={onOpenDossier}
                className="editorial-link font-editorial-mono text-xs uppercase tracking-[0.14em]"
                style={{ color: 'var(--ink-primary)' }}
              >
                <FileText className="h-3.5 w-3.5" />
                <span>Inspect Printable Academic Resume &amp; Credentials</span>
              </button>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <div
              className="contact-card rounded-3xl border p-7 md:p-10"
              style={{
                backgroundColor: 'var(--bg-pure)',
                borderColor: 'var(--hairline)',
                boxShadow: '0 24px 65px -32px oklch(15% 0.02 260 / 0.14)',
              }}
            >
              {submitted ? (
                <div className="flex min-h-[340px] flex-col items-start justify-center gap-4">
                  <span
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full"
                    style={{
                      backgroundColor: 'var(--accent-vermilion-soft)',
                      color: 'var(--accent-vermilion)',
                    }}
                  >
                    <Check className="h-6 w-6" />
                  </span>
                  <h3 className="font-editorial-display text-3xl font-semibold text-[var(--ink-primary)]">
                    Message Prepared for Prof. Chidanand Navi
                  </h3>
                  <p className="max-w-md text-base leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    Thank you, {formState.name}. Your note regarding{' '}
                    <span className="font-medium text-[var(--ink-primary)]">{formState.purpose}</span> is ready. You may also open it directly in your email client below.
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${PORTFOLIO_DATA.identity.email}?subject=${encodeURIComponent(
                        `[${formState.purpose}] from ${formState.name}`
                      )}&body=${encodeURIComponent(formState.message)}`}
                      className="rounded-full bg-[var(--ink-primary)] px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-[var(--bg-pure)]"
                    >
                      Open in Mail App →
                    </a>
                    <button
                      type="button"
                      onClick={async () => {
                        const formatted = `To: ${PORTFOLIO_DATA.identity.email}\nSubject: [${formState.purpose}] from ${formState.name}\n\n${formState.message}`;
                        try {
                          await navigator.clipboard.writeText(formatted);
                          soundEngine.playChime(659.25, 0.1);
                          showToast('Formatted Note Copied', 'Ready to paste into email or WhatsApp');
                        } catch {
                          // ignore clipboard errors
                        }
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] px-4 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors hover:bg-[var(--bg-stone)]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Note</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormState({
                          name: '',
                          email: '',
                          purpose: 'Student Mentorship / BBA & BCA Guidance',
                          message: '',
                        });
                      }}
                      className="rounded-full border border-[var(--hairline-strong)] px-5 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors hover:bg-[var(--bg-stone)]"
                    >
                      Write Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-editorial-mono text-[11px] uppercase tracking-[0.16em]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Student / Faculty Name"
                        className="w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:border-[var(--ink-primary)] focus:outline-none"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--hairline)',
                          color: 'var(--ink-primary)',
                        }}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-editorial-mono text-[11px] uppercase tracking-[0.16em]"
                        style={{ color: 'var(--ink-muted)' }}
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="you@college.edu"
                        className="w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:border-[var(--ink-primary)] focus:outline-none"
                        style={{
                          backgroundColor: 'var(--bg-canvas)',
                          borderColor: 'var(--hairline)',
                          color: 'var(--ink-primary)',
                        }}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-purpose"
                      className="mb-2 block font-editorial-mono text-[11px] uppercase tracking-[0.16em]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Inquiry Focus
                    </label>
                    <select
                      id="contact-purpose"
                      value={formState.purpose}
                      onChange={(e) => setFormState({ ...formState, purpose: e.target.value })}
                      className="w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:border-[var(--ink-primary)] focus:outline-none"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--hairline)',
                        color: 'var(--ink-primary)',
                      }}
                    >
                      <option>Student Mentorship / BBA &amp; BCA Guidance</option>
                      <option>Seminar / Conference Speaking Invitation</option>
                      <option>Teacher Training &amp; English Pedagogy Workshop</option>
                      <option>Academic Collaboration &amp; Publications</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-editorial-mono text-[11px] uppercase tracking-[0.16em]"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Write your question, course query, or invitation..."
                      className="w-full resize-y rounded-xl border px-4 py-3 text-sm transition-colors focus:border-[var(--ink-primary)] focus:outline-none"
                      style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--hairline)',
                        color: 'var(--ink-primary)',
                      }}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="font-editorial-mono text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                      Shiraguppi · Vijayapura · Karnataka
                    </span>
                    <MagneticButton
                      type="submit"
                      cursorLabel="SEND"
                      className="rounded-full bg-[var(--ink-primary)] px-7 py-3.5 text-xs font-medium tracking-wider uppercase text-[var(--bg-pure)]"
                    >
                      <span>Send Correspondence</span>
                      <Send className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Monumental Editorial Signature Footer */}
        <div className="border-t pt-12" style={{ borderColor: 'var(--hairline)' }}>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <p
              ref={signatureRef}
              className="font-editorial-serif text-[clamp(2.8rem,8.5vw,8rem)] leading-[0.86] font-medium italic tracking-tight will-change-transform"
              style={{ color: 'var(--ink-primary)' }}
            >
              Chidanand Navi<span style={{ color: 'var(--accent-vermilion)' }}>.</span>
            </p>

            <MagneticButton
              onClick={() => scrollTo('#hero', 0)}
              cursorLabel="TOP"
              className="rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-pure)] px-5 py-3 font-editorial-mono text-xs uppercase tracking-widest text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          <div
            className="mt-10 flex flex-col justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center"
            style={{ borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}
          >
            <span className="font-editorial-mono">
              © {new Date().getFullYear()} {PORTFOLIO_DATA.identity.fullName} · Assistant Professor of English
            </span>
            <span className="font-editorial-mono">
              {PORTFOLIO_DATA.identity.institutionShort}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

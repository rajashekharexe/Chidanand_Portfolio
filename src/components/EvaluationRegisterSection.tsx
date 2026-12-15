import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ClipboardCheck, Download, Plus, Printer, Search, Trash2, UserPlus } from 'lucide-react';
import { KineticHeading } from './KineticHeading';
import { useToast } from './ToastProvider';
import { soundEngine } from '../utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'chidanand-navi-evaluations';

export interface EvaluationRecord {
  name: string;
  registerNumber: string;
  course: string;
  subject: string;
  iaFirst: number;
  iaSecond: number;
  iaAssignment: number;
  iaNotes: number;
  iaAttendance: number;
  iaBehaviour: number;
  theory: number;
}

function gradeFor(percent: number) {
  if (percent >= 90) return { label: 'A+', tier: 'star' as const };
  if (percent >= 75) return { label: 'A', tier: 'star' as const };
  if (percent >= 60) return { label: 'B', tier: 'pass' as const };
  if (percent >= 40) return { label: 'C', tier: 'pass' as const };
  return { label: 'F', tier: 'fail' as const };
}

function loadSavedEvaluations(): EvaluationRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function EvaluationRegisterSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { showToast } = useToast();
  const [evaluations, setEvaluations] = useState<EvaluationRecord[]>(() => loadSavedEvaluations());
  const [courseFilter, setCourseFilter] = useState<'All' | 'BBA' | 'BCA'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [course, setCourse] = useState('');
  const [subject, setSubject] = useState('');
  const [studentName, setStudentName] = useState('');
  const [registerNumber, setRegisterNumber] = useState('');
  const [iaFirst, setIaFirst] = useState('');
  const [iaSecond, setIaSecond] = useState('');
  const [iaAssignment, setIaAssignment] = useState('');
  const [iaNotes, setIaNotes] = useState('');
  const [iaAttendance, setIaAttendance] = useState('');
  const [iaBehaviour, setIaBehaviour] = useState('');
  const [theory, setTheory] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(evaluations));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [evaluations]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.register-panel', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.grade-dist-track').forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            transformOrigin: 'left center',
            duration: 0.9,
            ease: 'expo.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const livePreview = useMemo(() => {
    const num = (v: string) => {
      const parsed = parseFloat(v);
      return Number.isNaN(parsed) ? 0 : parsed;
    };
    const totalIA =
      num(iaFirst) + num(iaSecond) + num(iaAssignment) + num(iaNotes) + num(iaAttendance) + num(iaBehaviour);
    const totalTheory = num(theory);
    const grandTotal = totalIA + totalTheory;
    return {
      totalIA: Math.min(30, Math.max(0, totalIA)),
      grandTotal: Math.min(100, Math.max(0, grandTotal)),
      grade: gradeFor(Math.min(100, Math.max(0, grandTotal))),
    };
  }, [iaFirst, iaSecond, iaAssignment, iaNotes, iaAttendance, iaBehaviour, theory]);

  const filteredWithIndex = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return evaluations
      .map((item, idx) => ({ item, idx }))
      .filter(({ item }) => {
        if (courseFilter !== 'All' && item.course !== courseFilter) return false;
        if (!q) return true;
        return (
          item.name.toLowerCase().includes(q) ||
          item.registerNumber.toLowerCase().includes(q) ||
          item.subject.toLowerCase().includes(q)
        );
      });
  }, [evaluations, courseFilter, searchQuery]);

  const classAverage = useMemo(() => {
    if (evaluations.length === 0) return null;
    const sum = evaluations.reduce((acc, ev) => {
      const ia =
        ev.iaFirst + ev.iaSecond + ev.iaAssignment + ev.iaNotes + ev.iaAttendance + ev.iaBehaviour;
      return acc + ia + ev.theory;
    }, 0);
    return (sum / evaluations.length).toFixed(1);
  }, [evaluations]);

  const cohortAnalytics = useMemo(() => {
    if (evaluations.length === 0) {
      return {
        iaAvg: '0.0',
        theoryAvg: '0.0',
        distinctions: 0,
        counts: { 'A+': 0, A: 0, B: 0, C: 0, F: 0 } as Record<'A+' | 'A' | 'B' | 'C' | 'F', number>,
      };
    }

    let iaSum = 0;
    let theorySum = 0;
    let distinctions = 0;
    const counts: Record<'A+' | 'A' | 'B' | 'C' | 'F', number> = {
      'A+': 0,
      A: 0,
      B: 0,
      C: 0,
      F: 0,
    };

    for (const ev of evaluations) {
      const ia =
        ev.iaFirst + ev.iaSecond + ev.iaAssignment + ev.iaNotes + ev.iaAttendance + ev.iaBehaviour;
      const grand = ia + ev.theory;
      iaSum += ia;
      theorySum += ev.theory;
      const label = gradeFor(grand).label as 'A+' | 'A' | 'B' | 'C' | 'F';
      counts[label] += 1;
      if (label === 'A+' || label === 'A') distinctions += 1;
    }

    return {
      iaAvg: (iaSum / evaluations.length).toFixed(1),
      theoryAvg: (theorySum / evaluations.length).toFixed(1),
      distinctions,
      counts,
    };
  }, [evaluations]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nums = [iaFirst, iaSecond, iaAssignment, iaNotes, iaAttendance, iaBehaviour].map((v) => parseFloat(v));
    const theoryVal = parseFloat(theory);

    const iaValid = nums.every((v) => !Number.isNaN(v) && v >= 0 && v <= 5);
    const theoryValid = !Number.isNaN(theoryVal) && theoryVal >= 0 && theoryVal <= 70;

    if (!course || !subject || !studentName.trim() || !registerNumber.trim() || !iaValid || !theoryValid) {
      setErrorMsg(
        'Please complete course, subject, student details, and valid marks (each IA component 0–5, Theory 0–70).'
      );
      return;
    }

    setErrorMsg('');
    soundEngine.playChord([587.33, 739.99, 880], 0.16);

    const nextRecord: EvaluationRecord = {
      course,
      subject,
      name: studentName.trim(),
      registerNumber: registerNumber.trim(),
      iaFirst: nums[0],
      iaSecond: nums[1],
      iaAssignment: nums[2],
      iaNotes: nums[3],
      iaAttendance: nums[4],
      iaBehaviour: nums[5],
      theory: theoryVal,
    };

    setEvaluations((prev) => [...prev, nextRecord]);
    showToast('Student Record Added', `${nextRecord.name} · ${nextRecord.course} ${nextRecord.subject}`);
    setStudentName('');
    setRegisterNumber('');
    setIaFirst('');
    setIaSecond('');
    setIaAssignment('');
    setIaNotes('');
    setIaAttendance('');
    setIaBehaviour('');
    setTheory('');
  };

  const addSampleStudent = () => {
    soundEngine.playChord([523.25, 659.25, 783.99], 0.14);
    const sampleCohort: EvaluationRecord[] = [
      {
        course: 'BBA',
        subject: 'English-I',
        name: 'Asha Rao (Sample)',
        registerNumber: 'U15KZ25S0001',
        iaFirst: 5,
        iaSecond: 4.5,
        iaAssignment: 5,
        iaNotes: 4.5,
        iaAttendance: 5,
        iaBehaviour: 5,
        theory: 63,
      },
      {
        course: 'BCA',
        subject: 'English-I',
        name: 'Rohan Deshpande (Sample)',
        registerNumber: 'U15KZ25C0014',
        iaFirst: 4.5,
        iaSecond: 4,
        iaAssignment: 4.5,
        iaNotes: 4,
        iaAttendance: 4.5,
        iaBehaviour: 4.5,
        theory: 54,
      },
      {
        course: 'BBA',
        subject: 'English-III',
        name: 'Sneha Kulkarni (Sample)',
        registerNumber: 'U15KZ24S0028',
        iaFirst: 5,
        iaSecond: 5,
        iaAssignment: 5,
        iaNotes: 4.5,
        iaAttendance: 5,
        iaBehaviour: 5,
        theory: 61,
      },
      {
        course: 'BCA',
        subject: 'English-III',
        name: 'Kiran Patil (Sample)',
        registerNumber: 'U15KZ24C0042',
        iaFirst: 3.5,
        iaSecond: 4,
        iaAssignment: 4,
        iaNotes: 3.5,
        iaAttendance: 4,
        iaBehaviour: 4,
        theory: 44,
      },
    ];
    setEvaluations((prev) => [...prev, ...sampleCohort]);
    showToast('Sample Cohort Loaded', '4 BBA & BCA illustrative records added');
  };

  const handleDelete = (originalIdx: number) => {
    soundEngine.playTick();
    setEvaluations((prev) => prev.filter((_, i) => i !== originalIdx));
  };

  const exportCsv = () => {
    if (evaluations.length === 0) return;
    const headers = [
      'Sl No',
      'Course',
      'Subject',
      'Student Name',
      'Register No',
      '1st IA (5)',
      '2nd IA (5)',
      'Assignment (5)',
      'Notes (5)',
      'Attendance (5)',
      'Behaviour (5)',
      'Total IA (30)',
      'Theory (70)',
      'Grand Total (100)',
      'Grade',
    ];
    const rows = evaluations.map((ev, i) => {
      const ia = ev.iaFirst + ev.iaSecond + ev.iaAssignment + ev.iaNotes + ev.iaAttendance + ev.iaBehaviour;
      const grand = ia + ev.theory;
      const g = gradeFor(grand).label;
      return [
        i + 1,
        ev.course,
        ev.subject,
        `"${ev.name.replace(/"/g, '""')}"`,
        ev.registerNumber,
        ev.iaFirst,
        ev.iaSecond,
        ev.iaAssignment,
        ev.iaNotes,
        ev.iaAttendance,
        ev.iaBehaviour,
        ia,
        ev.theory,
        grand,
        g,
      ].join(',');
    });
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'chidanand-navi-evaluation-register.csv';
    link.click();
    URL.revokeObjectURL(url);
    showToast('CSV Markbook Exported', `${evaluations.length} student records downloaded`);
  };

  return (
    <section
      id="register"
      ref={sectionRef}
      className="offscreen-section relative border-t py-24 md:py-36"
      style={{
        backgroundColor: 'var(--bg-pure)',
        borderColor: 'var(--hairline)',
      }}
    >
      <div className="atelier-container">
        <KineticHeading className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span
                className="font-editorial-mono text-xs tracking-[0.2em] uppercase"
                style={{ color: 'var(--accent-vermilion)' }}
              >
                06 / Classroom Evaluation Studio
              </span>
              <span className="h-px w-16" style={{ backgroundColor: 'var(--hairline-strong)' }} />
            </div>

            <h2 className="text-section-scale font-editorial-display font-medium text-[var(--ink-primary)]">
              Live Evaluation{' '}
              <span className="font-editorial-serif font-normal italic" style={{ color: 'var(--accent-vermilion)' }}>
                Register
              </span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed md:text-base" style={{ color: 'var(--ink-secondary)' }}>
              Integrated directly from Prof. Chidanand Navi&apos;s faculty markbook for BBA &amp; BCA cohorts—calculating continuous 30-mark Internal Assessment and 70-mark Theory grades automatically, saved in browser storage with CSV export.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              className="rounded-full border px-4 py-2 font-editorial-mono text-xs"
              style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--hairline)' }}
            >
              Class Average:{' '}
              <strong style={{ color: 'var(--accent-vermilion)' }}>
                {classAverage !== null ? `${classAverage}%` : '—'}
              </strong>
            </div>
            {evaluations.length > 0 && (
              <>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] px-3.5 py-2 font-editorial-mono text-xs uppercase tracking-wider text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-stone)]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>
                <button
                  type="button"
                  onClick={exportCsv}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] px-3.5 py-2 font-editorial-mono text-xs uppercase tracking-wider text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-stone)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Export CSV</span>
                </button>
              </>
            )}
          </div>
        </KineticHeading>

        {/* Live Cohort Analytics Strip (visible when entries exist) */}
        {evaluations.length > 0 && (
          <div className="register-panel mb-8 grid grid-cols-1 gap-4 rounded-3xl border p-5 md:grid-cols-12 md:items-center" style={{ backgroundColor: 'var(--bg-canvas)', borderColor: 'var(--hairline)' }}>
            <div className="grid grid-cols-3 gap-4 md:col-span-6">
              <div>
                <span className="block font-editorial-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">IA Mean</span>
                <span className="font-editorial-display text-xl font-semibold text-[var(--ink-primary)] tabular-nums">{cohortAnalytics.iaAvg} <span className="text-xs font-normal text-[var(--ink-muted)]">/ 30</span></span>
              </div>
              <div>
                <span className="block font-editorial-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">Theory Mean</span>
                <span className="font-editorial-display text-xl font-semibold text-[var(--ink-primary)] tabular-nums">{cohortAnalytics.theoryAvg} <span className="text-xs font-normal text-[var(--ink-muted)]">/ 70</span></span>
              </div>
              <div>
                <span className="block font-editorial-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">A+ / A Honors</span>
                <span className="font-editorial-display text-xl font-semibold tabular-nums" style={{ color: 'var(--accent-vermilion)' }}>{cohortAnalytics.distinctions}</span>
              </div>
            </div>

            <div className="md:col-span-6">
              <div className="mb-1.5 flex items-center justify-between font-editorial-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                <span>Grade Distribution</span>
                <span>
                  A+:{cohortAnalytics.counts['A+']} · A:{cohortAnalytics.counts.A} · B:{cohortAnalytics.counts.B} · C:{cohortAnalytics.counts.C} · F:{cohortAnalytics.counts.F}
                </span>
              </div>
              <div className="grade-dist-track flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-stone)]">
                {(['A+', 'A', 'B', 'C', 'F'] as const).map((g) => {
                  const pct = (cohortAnalytics.counts[g] / evaluations.length) * 100;
                  if (pct <= 0) return null;
                  const bg =
                    g === 'A+'
                      ? 'var(--accent-vermilion)'
                      : g === 'A'
                        ? 'var(--accent-bronze)'
                        : g === 'B'
                          ? 'var(--ink-primary)'
                          : g === 'C'
                            ? 'var(--ink-secondary)'
                            : 'oklch(55% 0.16 20)';
                  return <div key={g} style={{ width: `${pct}%`, backgroundColor: bg }} title={`${g}: ${cohortAnalytics.counts[g]}`} />;
                })}
              </div>
            </div>
          </div>
        )}

        {/* Marks Entry Form Card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="register-panel mb-10 rounded-3xl border p-6 md:p-9"
          style={{
            backgroundColor: 'var(--bg-canvas)',
            borderColor: 'var(--hairline)',
          }}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="reg-course" className="mb-1.5 block font-editorial-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Course
              </label>
              <select
                id="reg-course"
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--ink-primary)] focus:outline-none"
                style={{ backgroundColor: 'var(--bg-pure)', borderColor: 'var(--hairline)', color: 'var(--ink-primary)' }}
              >
                <option value="">Select course</option>
                <option value="BBA">BBA</option>
                <option value="BCA">BCA</option>
              </select>
            </div>

            <div>
              <label htmlFor="reg-subject" className="mb-1.5 block font-editorial-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Subject
              </label>
              <select
                id="reg-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--ink-primary)] focus:outline-none"
                style={{ backgroundColor: 'var(--bg-pure)', borderColor: 'var(--hairline)', color: 'var(--ink-primary)' }}
              >
                <option value="">Select subject</option>
                <option value="English-I">English-I</option>
                <option value="English-III">English-III</option>
              </select>
            </div>

            <div>
              <label htmlFor="reg-student" className="mb-1.5 block font-editorial-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Student Name
              </label>
              <input
                id="reg-student"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Asha Rao"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--ink-primary)] focus:outline-none"
                style={{ backgroundColor: 'var(--bg-pure)', borderColor: 'var(--hairline)', color: 'var(--ink-primary)' }}
              />
            </div>

            <div>
              <label htmlFor="reg-number" className="mb-1.5 block font-editorial-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Register No.
              </label>
              <input
                id="reg-number"
                type="text"
                value={registerNumber}
                onChange={(e) => setRegisterNumber(e.target.value)}
                placeholder="e.g. U15KZ25S0001"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm focus:border-[var(--ink-primary)] focus:outline-none"
                style={{ backgroundColor: 'var(--bg-pure)', borderColor: 'var(--hairline)', color: 'var(--ink-primary)' }}
              />
            </div>
          </div>

          <div className="mt-6 border-t pt-5" style={{ borderColor: 'var(--hairline)' }}>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <span className="font-editorial-mono text-[11px] uppercase tracking-[0.14em]" style={{ color: 'var(--accent-vermilion)' }}>
                Internal Assessment (6 components · 5 marks each = 30)
              </span>

              {/* Real-Time Animated SVG Circular Grade Dial */}
              <div className="inline-flex items-center gap-3 rounded-full border bg-[var(--bg-pure)] py-1.5 pl-2 pr-4" style={{ borderColor: 'var(--hairline)' }}>
                <div className="relative flex h-9 w-9 items-center justify-center">
                  <svg viewBox="0 0 36 36" className="h-9 w-9 -rotate-90">
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke="var(--hairline)"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="14"
                      fill="none"
                      stroke={livePreview.grade.tier === 'star' ? 'var(--accent-vermilion)' : 'var(--ink-primary)'}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 14}
                      strokeDashoffset={2 * Math.PI * 14 * (1 - livePreview.grandTotal / 100)}
                      className="transition-[stroke-dashoffset] duration-300 ease-out"
                    />
                  </svg>
                  <span className="absolute font-editorial-mono text-[10px] font-semibold text-[var(--ink-primary)]">
                    {livePreview.grade.label}
                  </span>
                </div>
                <span className="font-editorial-mono text-xs text-[var(--ink-secondary)]">
                  IA <strong>{livePreview.totalIA}/30</strong> · Total <strong>{livePreview.grandTotal}/100</strong>
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { id: 'ia-1', label: 'First IA (05)', val: iaFirst, set: setIaFirst },
                { id: 'ia-2', label: 'Second IA (05)', val: iaSecond, set: setIaSecond },
                { id: 'ia-3', label: 'Assignment (05)', val: iaAssignment, set: setIaAssignment },
                { id: 'ia-4', label: 'Notes (05)', val: iaNotes, set: setIaNotes },
                { id: 'ia-5', label: 'Attendance (05)', val: iaAttendance, set: setIaAttendance },
                { id: 'ia-6', label: 'Behaviour (05)', val: iaBehaviour, set: setIaBehaviour },
              ].map((field) => (
                <div key={field.id}>
                  <label htmlFor={field.id} className="mb-1 block font-editorial-mono text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type="number"
                    min={0}
                    max={5}
                    step="0.5"
                    value={field.val}
                    onChange={(e) => field.set(e.target.value)}
                    placeholder="0"
                    className="w-full rounded-xl border px-3 py-2 text-sm tabular-nums focus:border-[var(--ink-primary)] focus:outline-none"
                    style={{ backgroundColor: 'var(--bg-pure)', borderColor: 'var(--hairline)', color: 'var(--ink-primary)' }}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-4 border-t pt-5 sm:flex-row sm:items-end sm:justify-between" style={{ borderColor: 'var(--hairline)' }}>
            <div className="w-full sm:max-w-xs">
              <label htmlFor="reg-theory" className="mb-1 block font-editorial-mono text-[11px] uppercase tracking-wider text-[var(--ink-muted)]">
                Semester Theory Marks (Max 70)
              </label>
              <input
                id="reg-theory"
                type="number"
                min={0}
                max={70}
                step="0.5"
                value={theory}
                onChange={(e) => setTheory(e.target.value)}
                placeholder="0"
                className="w-full rounded-xl border px-3.5 py-2.5 text-sm tabular-nums focus:border-[var(--ink-primary)] focus:outline-none"
                style={{ backgroundColor: 'var(--bg-pure)', borderColor: 'var(--hairline)', color: 'var(--ink-primary)' }}
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {evaluations.length === 0 && (
                <button
                  type="button"
                  onClick={addSampleStudent}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--bg-pure)] px-4 py-2.5 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:border-[var(--ink-primary)] hover:text-[var(--ink-primary)]"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>Load Sample Cohort (4)</span>
                </button>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-3 text-xs font-medium tracking-wider uppercase text-[var(--bg-pure)] transition-opacity hover:opacity-90"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add to Register</span>
              </button>
            </div>
          </div>

          {errorMsg && (
            <p role="alert" className="mt-3 font-editorial-mono text-xs" style={{ color: 'var(--accent-vermilion)' }}>
              {errorMsg}
            </p>
          )}
        </form>

        {/* Register Ledger Table */}
        <div
          className="register-panel overflow-hidden rounded-3xl border"
          style={{ backgroundColor: 'var(--bg-pure)', borderColor: 'var(--hairline)' }}
        >
          <div
            className="flex flex-col justify-between gap-4 border-b px-6 py-4 sm:flex-row sm:items-center"
            style={{ borderColor: 'var(--hairline)', backgroundColor: 'var(--bg-canvas)' }}
          >
            <div className="flex items-center gap-2.5">
              <ClipboardCheck className="h-4 w-4" style={{ color: 'var(--accent-vermilion)' }} />
              <h3 className="font-editorial-display text-base font-semibold text-[var(--ink-primary)]">
                Student Marks Register ({evaluations.length})
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {(['All', 'BBA', 'BCA'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCourseFilter(c)}
                  className={`rounded-full border px-3 py-1 font-editorial-mono text-[11px] uppercase transition-colors ${
                    courseFilter === c
                      ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--bg-pure)]'
                      : 'border-[var(--hairline)] bg-[var(--bg-pure)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {c}
                </button>
              ))}

              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--ink-muted)]" />
                <input
                  type="search"
                  aria-label="Filter register by student or register number"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search student / reg no..."
                  className="rounded-full border py-1.5 pl-8 pr-3 text-xs focus:border-[var(--ink-primary)] focus:outline-none"
                  style={{ backgroundColor: 'var(--bg-pure)', borderColor: 'var(--hairline)', color: 'var(--ink-primary)' }}
                />
              </div>
            </div>
          </div>

          {filteredWithIndex.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <p className="font-editorial-serif text-2xl italic text-[var(--ink-primary)]">
                {evaluations.length === 0
                  ? 'No student entries recorded yet.'
                  : 'No entries match your current filter.'}
              </p>
              <p className="mt-1 text-sm" style={{ color: 'var(--ink-muted)' }}>
                Add a student above—or load an illustrative 4-student BBA/BCA cohort—to inspect live IA totals, grade distribution, and CSV export.
              </p>
              {evaluations.length === 0 && (
                <button
                  type="button"
                  onClick={addSampleStudent}
                  data-cursor="DEMO"
                  className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--accent-vermilion)] bg-[var(--accent-vermilion-soft)] px-5 py-2.5 text-xs font-medium tracking-wide text-[var(--accent-vermilion)] transition-colors hover:bg-[var(--accent-vermilion)] hover:text-[var(--bg-pure)]"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>Load Sample BBA &amp; BCA Cohort</span>
                </button>
              )}
            </div>
          ) : (
            <div className="overflow-x-auto" data-lenis-prevent>
              <table className="w-full min-w-[1140px] border-collapse font-editorial-mono text-xs whitespace-nowrap">
                <thead>
                  <tr className="border-b text-left uppercase tracking-wider" style={{ borderColor: 'var(--hairline)', color: 'var(--ink-muted)' }}>
                    <th className="px-4 py-3.5">#</th>
                    <th className="px-4 py-3.5">Course</th>
                    <th className="px-4 py-3.5">Subject</th>
                    <th className="px-4 py-3.5">Student</th>
                    <th className="px-4 py-3.5">Reg. No.</th>
                    <th className="px-3 py-3.5">IA1</th>
                    <th className="px-3 py-3.5">IA2</th>
                    <th className="px-3 py-3.5">Asgn</th>
                    <th className="px-3 py-3.5">Notes</th>
                    <th className="px-3 py-3.5">Att</th>
                    <th className="px-3 py-3.5">Beh</th>
                    <th className="px-4 py-3.5">Total IA</th>
                    <th className="px-4 py-3.5">Theory</th>
                    <th className="px-4 py-3.5">Grand</th>
                    <th className="px-4 py-3.5">Grade</th>
                    <th className="px-4 py-3.5"></th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: 'var(--hairline)' }}>
                  {filteredWithIndex.map(({ item: ev, idx }, rowNum) => {
                    const totalIA =
                      ev.iaFirst + ev.iaSecond + ev.iaAssignment + ev.iaNotes + ev.iaAttendance + ev.iaBehaviour;
                    const grand = totalIA + ev.theory;
                    const grade = gradeFor(grand);

                    return (
                      <tr key={`${ev.registerNumber}-${idx}`} className="transition-colors hover:bg-[var(--bg-canvas)]">
                        <td className="px-4 py-3.5 text-[var(--ink-muted)]">{rowNum + 1}</td>
                        <td className="px-4 py-3.5 font-medium text-[var(--ink-secondary)]">{ev.course}</td>
                        <td className="px-4 py-3.5 text-[var(--ink-secondary)]">{ev.subject}</td>
                        <td className="px-4 py-3.5 font-sans text-sm font-medium text-[var(--ink-primary)]">{ev.name}</td>
                        <td className="px-4 py-3.5 text-[var(--ink-secondary)]">{ev.registerNumber}</td>
                        <td className="px-3 py-3.5 tabular-nums">{ev.iaFirst}</td>
                        <td className="px-3 py-3.5 tabular-nums">{ev.iaSecond}</td>
                        <td className="px-3 py-3.5 tabular-nums">{ev.iaAssignment}</td>
                        <td className="px-3 py-3.5 tabular-nums">{ev.iaNotes}</td>
                        <td className="px-3 py-3.5 tabular-nums">{ev.iaAttendance}</td>
                        <td className="px-3 py-3.5 tabular-nums">{ev.iaBehaviour}</td>
                        <td className="px-4 py-3.5 font-semibold tabular-nums">{totalIA} / 30</td>
                        <td className="px-4 py-3.5 tabular-nums">{ev.theory} / 70</td>
                        <td className="px-4 py-3.5 font-semibold tabular-nums" style={{ color: 'var(--accent-vermilion)' }}>
                          {grand} / 100
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className="inline-flex h-7 min-w-[28px] items-center justify-center rounded-full border px-2 font-semibold"
                            style={{
                              borderColor:
                                grade.tier === 'star'
                                  ? 'var(--accent-bronze)'
                                  : grade.tier === 'fail'
                                    ? 'var(--accent-vermilion)'
                                    : 'var(--hairline-strong)',
                              color:
                                grade.tier === 'fail'
                                  ? 'var(--accent-vermilion)'
                                  : 'var(--ink-primary)',
                              backgroundColor:
                                grade.tier === 'star' ? 'var(--accent-bronze-soft)' : 'transparent',
                            }}
                          >
                            {grade.label}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-right">
                          <button
                            type="button"
                            onClick={() => handleDelete(idx)}
                            aria-label={`Remove ${ev.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-muted)] transition-colors hover:bg-[var(--accent-vermilion-soft)] hover:text-[var(--accent-vermilion)]"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

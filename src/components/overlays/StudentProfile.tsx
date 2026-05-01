import { useState } from 'react';
import clsx from 'clsx';
import { useApp } from '../../contexts/AppContext';
import { calcAvg, calcTotal, isMyChild } from '../../utils/student';
import { getGrade } from '../../utils/grades';
import { formatCurrency } from '../../utils/format';
import { subjectRemarksPool, subjectTeachers } from '../../data/remarks';
import { getRemarkTier } from '../../data/remarks';
import type { SubjectKey } from '../../types';

const CLASS_TEACHER: Record<string, string> = {
  '1A':'Ms. Sunita Verma','1B':'Ms. Rekha Joshi',
  '2A':'Ms. Nirmala Pillai','2B':'Ms. Geetha Rao',
  '3A':'Mr. Prakash Nair','3B':'Ms. Usha Menon',
  '4A':'Ms. Lakshmi Bhat','4B':'Mr. Sanjay Das',
  '5A':'Ms. Pooja Saxena','5B':'Mr. Deepak Mishra',
  '6A':'Dr. Ramesh Kumar','6B':'Mr. Vikas Patel',
  '7A':'Ms. Anjali Reddy','7B':'Mr. Arjun Singh',
  '8A':'Ms. Divya Gupta','8B':'Ms. Sneha Iyer',
  '9A':'Ms. Priya Singh','9B':'Mr. Ashish Verma',
  '10A':'Ms. Kavya Nair','10B':'Ms. Meera Chopra',
};

interface SubjectInfo { key: SubjectKey; name: string; score: number; color: string }

const SUBJECTS: Omit<SubjectInfo, 'score'>[] = [
  { key: 'math',    name: 'Math',    color: '#6c63ff' },
  { key: 'science', name: 'Science', color: '#ff9f43' },
  { key: 'english', name: 'English', color: '#51cf66' },
  { key: 'kannada', name: 'Kannada', color: '#74c0fc' },
  { key: 'hindi',   name: 'Hindi',   color: '#ffd43b' },
];

function getTeacherInitials(teacherName: string): string {
  const parts = teacherName.split(' ');
  const last = parts[parts.length - 1];
  const firstLetter = parts[0].replace(/[^A-Z]/g, '').charAt(0);
  return `${last.charAt(0)}${firstLetter}`;
}

export function StudentProfile() {
  const { state, closeProfile } = useApp();
  const student = state.profileStudent;
  const [activeSubjIdx, setActiveSubjIdx] = useState(0);

  const open = student !== null;

  if (!student) {
    return (
      <div className="fixed inset-0 bg-bg-base z-[2000] flex flex-col translate-x-full transition-transform duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)]" />
    );
  }

  const avg = calcAvg(student);
  const total = calcTotal(student);
  const { grade, color: gradeColor } = getGrade(avg);
  const pass = avg >= 50;
  const mine = isMyChild(student, state.currentParent);

  const subjects: SubjectInfo[] = SUBJECTS.map(s => ({ ...s, score: student[s.key] }));
  const activeSubj = subjects[activeSubjIdx];
  const tier = getRemarkTier(activeSubj.score);
  const pool = subjectRemarksPool[activeSubj.key][tier];
  const teacher = subjectTeachers[activeSubj.key];
  const teacherName = teacher.classes.includes(student.class) ? teacher.name : teacher.alt;

  return (
    <div
      className={clsx(
        'fixed inset-0 bg-bg-base z-[2000] flex flex-col overflow-y-auto',
        'transition-transform duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
        open ? 'translate-x-0' : 'translate-x-full',
      )}
    >
      {/* Topbar */}
      <div className="flex items-center gap-4 px-10 py-[18px] bg-surface border-b border-border-subtle sticky top-0 z-10">
        <button
          onClick={closeProfile}
          className="bg-surface-hover border border-border-subtle text-text-body px-[18px] py-2 rounded-md cursor-pointer text-[13px] font-semibold transition-all duration-200 flex items-center gap-2 hover:bg-border-subtle hover:text-text-heading"
        >
          ← Back to Dashboard
        </button>
        <div className="text-sm text-text-dim">
          Airaa AI &nbsp;›&nbsp; <span className="text-brand font-semibold">Student Profile</span>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-[900px] mx-auto w-full px-8 pt-10 pb-16">
        {/* Hero */}
        <div className="flex gap-7 items-start mb-9">
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-brand to-brand-light flex items-center justify-center text-5xl font-bold text-white flex-shrink-0 shadow-[0_8px_32px_rgba(108,99,255,0.35)]">
            {student.name.charAt(0)}
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-text-heading mb-1.5 font-sora">{student.name}</h1>
            <div className="flex gap-4 flex-wrap">
              {[
                { label: 'Class', value: student.class },
                { label: 'Roll', value: `#${student.roll}` },
                { label: 'Attendance', value: `${student.attendance}%` },
              ].map(chip => (
                <div key={chip.label} className="bg-surface-hover border border-border-subtle rounded-full px-3.5 py-1 text-xs text-text-dim">
                  {chip.label} <strong className="text-text-body">{chip.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Grade banner */}
        <div className="flex items-center justify-between bg-gradient-to-br from-[#1a1f35] to-surface border border-[#6c63ff44] rounded-xl px-7 py-5 mb-8">
          <div>
            <div className="text-[13px] text-text-dim mb-1.5">Overall Performance</div>
            <div className="text-[56px] font-bold leading-none font-sora" style={{ color: gradeColor }}>{grade}</div>
          </div>
          <div className="text-right">
            <div className="text-[22px] font-bold text-text-heading">{total} / 500</div>
            <div className="text-sm font-semibold mt-1" style={{ color: pass ? '#51cf66' : '#ff6b6b' }}>
              {pass ? '✓ Passed' : '✗ Failed'}
            </div>
          </div>
        </div>

        {/* Subject scores */}
        <h2 className="text-base font-semibold text-text-heading mb-4 pb-2.5 border-b border-border-subtle">Subject-wise Scores</h2>
        <div className="grid grid-cols-2 gap-3.5 mb-6">
          {subjects.map(s => (
            <div key={s.key} className="bg-surface border border-border-subtle rounded-xl p-4">
              <div className="flex justify-between mb-2 text-[13px]">
                <span className="text-text-body font-semibold">{s.name}</span>
                <span className="font-bold" style={{ color: s.color }}>
                  {s.score}<span className="text-text-dim font-normal"> / 100</span>
                </span>
              </div>
              <div className="h-1.5 bg-border-subtle rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-[800ms] ease-[cubic-bezier(0.4,0,0.2,1)]"
                  style={{ width: `${s.score}%`, background: s.color }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Subject remarks */}
        <h2 className="text-base font-semibold text-text-heading mb-4 pb-2.5 border-b border-border-subtle">Teacher Remarks</h2>
        <div className="flex gap-2 flex-wrap mb-5">
          {subjects.map((s, i) => (
            <button
              key={s.key}
              onClick={() => setActiveSubjIdx(i)}
              className={clsx(
                'px-[18px] py-2 rounded-full border text-[13px] font-semibold cursor-pointer transition-all duration-200',
                i === activeSubjIdx
                  ? 'opacity-100'
                  : 'bg-surface-hover border-border-subtle text-text-dim hover:border-brand hover:text-text-body',
              )}
              style={
                i === activeSubjIdx
                  ? { borderColor: s.color, background: `${s.color}22`, color: s.color }
                  : undefined
              }
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="bg-surface border border-border-subtle rounded-xl p-5 mb-8 animate-fadeIn">
          {/* Teacher row */}
          <div className="flex items-center gap-2.5 mb-4">
            <div
              className="w-[34px] h-[34px] rounded-md flex items-center justify-center text-[13px] font-bold text-white flex-shrink-0"
              style={{ background: `linear-gradient(135deg, ${activeSubj.color}, ${activeSubj.color}aa)` }}
            >
              {getTeacherInitials(teacherName)}
            </div>
            <div>
              <div className="text-[13px] font-semibold text-text-heading">{teacherName}</div>
              <div className="text-[11px] text-text-dim">{activeSubj.name} Teacher · Term 2, 2025–26</div>
            </div>
          </div>

          {/* Strengths */}
          <div className="mb-3">
            <div className="text-[11px] font-bold tracking-[0.6px] uppercase text-success mb-1.5">What's Going Well</div>
            {pool.strengths.map((pt, i) => (
              <div key={i} className="flex gap-2 text-xs text-text-body leading-relaxed mb-1">
                <div className="w-1.5 h-1.5 rounded-full bg-success flex-shrink-0 mt-1.5" />
                <span>{pt}</span>
              </div>
            ))}
          </div>

          {/* Improve */}
          <div className="mb-3">
            <div className="text-[11px] font-bold tracking-[0.6px] uppercase text-warning mb-1.5">Areas to Improve</div>
            {pool.improve.map((pt, i) => (
              <div key={i} className="flex gap-2 text-xs text-text-body leading-relaxed mb-1">
                <div className="w-1.5 h-1.5 rounded-full bg-warning flex-shrink-0 mt-1.5" />
                <span>{pt}</span>
              </div>
            ))}
          </div>

          <div className="text-xs text-text-dim italic mt-3.5 pt-3.5 border-t border-[#21262d] leading-relaxed">
            {pool.closing}
          </div>
        </div>

        {/* Class teacher remarks */}
        <h2 className="text-base font-semibold text-text-heading mb-4 pb-2.5 border-b border-border-subtle">Class Teacher's Remarks</h2>
        <div className="bg-surface border border-border-subtle border-l-4 border-l-brand rounded-xl px-7 py-6 mb-8">
          <span className="text-5xl text-brand opacity-30 font-serif leading-[0.8] block mb-2.5">"</span>
          <p className="text-sm text-text-body italic leading-[1.8]">{student.remarks}</p>
          <div className="mt-4 pt-3.5 border-t border-border-subtle flex justify-between items-center">
            <div className="text-xs text-text-dim">— {CLASS_TEACHER[student.class] ?? 'Class Teacher'}, Class {student.class}</div>
            <div className="text-[11px] bg-[rgba(108,99,255,0.15)] text-brand-light px-2.5 py-0.5 rounded-full">Term 2 · 2025–26</div>
          </div>
        </div>

        {/* Fee status */}
        <h2 className="text-base font-semibold text-text-heading mb-4 pb-2.5 border-b border-border-subtle">Fee Status</h2>
        <div className="bg-surface border border-border-subtle rounded-xl p-5 flex justify-between items-center">
          <div className="text-sm text-text-body">Outstanding Balance</div>
          {mine || !state.currentParent ? (
            <div
              className="text-xl font-bold"
              style={{ color: student.fees > 0 ? '#ff6b6b' : '#51cf66' }}
            >
              {student.fees > 0 ? `${formatCurrency(student.fees)} Pending` : 'No dues — Cleared ✓'}
            </div>
          ) : (
            <div className="text-sm text-text-dim">🔒 Financial information is private</div>
          )}
        </div>
      </div>
    </div>
  );
}

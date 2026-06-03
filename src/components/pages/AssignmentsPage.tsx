import { useState } from 'react';
import clsx from 'clsx';

type Tab = 'all' | 'pending' | 'submitted' | 'graded';

interface Assignment {
  id: number;
  title: string;
  subject: string;
  class: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded';
  grade?: string;
  teacher: string;
  description: string;
}

const ASSIGNMENTS: Assignment[] = [
  {
    id: 1,
    title: 'Quadratic Equations Worksheet',
    subject: 'Mathematics',
    class: 'Grade 10',
    dueDate: '8 May 2025',
    status: 'pending',
    teacher: 'Mr. Venkatesh',
    description: 'Solve all 20 problems from Chapter 4. Show all working steps.',
  },
  {
    id: 2,
    title: 'Plant Cell Diagram',
    subject: 'Science',
    class: 'Grade 7',
    dueDate: '6 May 2025',
    status: 'submitted',
    teacher: 'Ms. Kavitha',
    description: 'Draw and label a plant cell diagram. Include all organelles.',
  },
  {
    id: 3,
    title: 'Essay: My Favourite Season',
    subject: 'English',
    class: 'Grade 5',
    dueDate: '3 May 2025',
    status: 'graded',
    grade: 'A',
    teacher: 'Ms. Preethi',
    description: 'Write a 300-word essay describing your favourite season with examples.',
  },
  {
    id: 4,
    title: 'Rivers of India Map Work',
    subject: 'Social Studies',
    class: 'Grade 6',
    dueDate: '10 May 2025',
    status: 'pending',
    teacher: 'Mr. Suresh',
    description: 'Mark and label all major rivers on the outline map of India.',
  },
  {
    id: 5,
    title: 'Kannada Poem Recitation',
    subject: 'Kannada',
    class: 'Grade 4',
    dueDate: '7 May 2025',
    status: 'submitted',
    teacher: 'Ms. Shylaja',
    description: 'Learn and recite the poem "Baaregaagi" from the textbook.',
  },
  {
    id: 6,
    title: 'Newton\'s Laws Problems',
    subject: 'Physics',
    class: 'Grade 9',
    dueDate: '12 May 2025',
    status: 'pending',
    teacher: 'Mr. Ramesh',
    description: 'Solve 15 numericals on Newton\'s three laws from Chapter 9.',
  },
  {
    id: 7,
    title: 'Hindi Story Writing',
    subject: 'Hindi',
    class: 'Grade 3',
    dueDate: '28 Apr 2025',
    status: 'graded',
    grade: 'B+',
    teacher: 'Ms. Anitha',
    description: 'Write a short story in Hindi of at least 150 words.',
  },
  {
    id: 8,
    title: 'Periodic Table Quiz Prep',
    subject: 'Chemistry',
    class: 'Grade 10',
    dueDate: '9 May 2025',
    status: 'pending',
    teacher: 'Ms. Deepa',
    description: 'Memorise the first 20 elements. Quiz will be held in class.',
  },
  {
    id: 9,
    title: 'Bar Graph: Favourite Sports',
    subject: 'Mathematics',
    class: 'Grade 5',
    dueDate: '2 May 2025',
    status: 'graded',
    grade: 'A+',
    teacher: 'Mr. Harish',
    description: 'Conduct a class survey and draw a bar graph with your results.',
  },
  {
    id: 10,
    title: 'Food Chain Poster',
    subject: 'Science',
    class: 'Grade 4',
    dueDate: '11 May 2025',
    status: 'submitted',
    teacher: 'Ms. Kavitha',
    description: 'Create a colourful poster showing a food chain from your surroundings.',
  },
];

const SUBJECT_COLORS: Record<string, string> = {
  Mathematics:   'rgba(108,99,255,0.15)',
  Science:       'rgba(81,207,102,0.15)',
  English:       'rgba(74,158,255,0.15)',
  'Social Studies': 'rgba(252,196,25,0.15)',
  Kannada:       'rgba(255,107,107,0.15)',
  Physics:       'rgba(148,216,45,0.15)',
  Hindi:         'rgba(255,159,28,0.15)',
  Chemistry:     'rgba(190,75,219,0.15)',
};

const SUBJECT_TEXT: Record<string, string> = {
  Mathematics:   '#a594f9',
  Science:       '#51cf66',
  English:       '#4a9eff',
  'Social Studies': '#fcc419',
  Kannada:       '#ff6b6b',
  Physics:       '#94d82d',
  Hindi:         '#ff9f1c',
  Chemistry:     '#be4bdb',
};

function StatusBadge({ status, grade }: { status: Assignment['status']; grade?: string }) {
  if (status === 'graded') {
    return (
      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[rgba(108,99,255,0.2)] text-brand-light">
        Graded {grade ? `· ${grade}` : ''}
      </span>
    );
  }
  if (status === 'submitted') {
    return (
      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[rgba(81,207,102,0.15)] text-[#51cf66]">
        Submitted
      </span>
    );
  }
  return (
    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[rgba(255,107,107,0.15)] text-[#ff6b6b]">
      Pending
    </span>
  );
}

const TABS: { key: Tab; label: string }[] = [
  { key: 'all',       label: 'All' },
  { key: 'pending',   label: 'Pending' },
  { key: 'submitted', label: 'Submitted' },
  { key: 'graded',    label: 'Graded' },
];

export function AssignmentsPage() {
  const [tab, setTab] = useState<Tab>('all');

  const items = tab === 'all' ? ASSIGNMENTS : ASSIGNMENTS.filter(a => a.status === tab);

  const counts = {
    all:       ASSIGNMENTS.length,
    pending:   ASSIGNMENTS.filter(a => a.status === 'pending').length,
    submitted: ASSIGNMENTS.filter(a => a.status === 'submitted').length,
    graded:    ASSIGNMENTS.filter(a => a.status === 'graded').length,
  };

  return (
    <div className="p-7 overflow-y-auto flex-1 animate-fadeIn">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-heading mb-2.5">Assignments</h1>
        <p className="text-text-dim text-sm">All class assignments — Term 2, 2025</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border-subtle mb-6">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={clsx(
              'px-5 py-3 bg-transparent border-0 text-sm font-semibold border-b-2 transition-all duration-300 cursor-pointer flex items-center gap-1.5',
              tab === t.key ? 'text-brand border-b-brand' : 'text-text-dim border-b-transparent hover:text-text-body',
            )}
          >
            {t.label}
            <span className={clsx(
              'text-[11px] px-1.5 py-0.5 rounded-full font-bold',
              tab === t.key ? 'bg-[rgba(108,99,255,0.2)] text-brand-light' : 'bg-surface text-text-dim',
            )}>
              {counts[t.key]}
            </span>
          </button>
        ))}
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-4">
        {items.map(a => (
          <div
            key={a.id}
            className="bg-surface border border-border-subtle rounded-xl p-5 transition-all duration-200 hover:border-brand hover:shadow-[0_4px_12px_rgba(108,99,255,0.12)]"
          >
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <span
                    className="text-[11px] font-semibold px-2 py-0.5 rounded"
                    style={{
                      background: SUBJECT_COLORS[a.subject] ?? 'rgba(108,99,255,0.15)',
                      color: SUBJECT_TEXT[a.subject] ?? '#a594f9',
                    }}
                  >
                    {a.subject}
                  </span>
                  <span className="text-text-dim text-[12px]">{a.class}</span>
                </div>
                <h3 className="text-base font-semibold text-text-heading mb-1">{a.title}</h3>
                <p className="text-text-dim text-[13px] mb-2">{a.description}</p>
                <div className="text-[12px] text-text-dim">
                  Teacher: <span className="text-text-body">{a.teacher}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2 flex-shrink-0">
                <StatusBadge status={a.status} grade={a.grade} />
                <div className="text-[12px] text-text-dim">
                  Due: <span className="text-text-body font-medium">{a.dueDate}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

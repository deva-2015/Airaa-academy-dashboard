import { useState } from 'react';
import clsx from 'clsx';

type Category = 'all' | 'general' | 'exam' | 'event' | 'holiday' | 'sports';

interface Announcement {
  id: number;
  title: string;
  body: string;
  category: Exclude<Category, 'all'>;
  date: string;
  author: string;
  pinned?: boolean;
}

const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 1,
    title: 'Term 2 Examinations Schedule',
    body: 'Term 2 final examinations will be held from 20 May to 30 May 2025. Time tables have been sent home. Students are advised to begin revision immediately. Hall tickets will be distributed on 15 May.',
    category: 'exam',
    date: '5 May 2025',
    author: 'Principal Office',
    pinned: true,
  },
  {
    id: 2,
    title: 'Annual Sports Day — Save the Date',
    body: 'Airaa Academy\'s Annual Sports Day will be held on 17 May 2025 at the school grounds. Parents are warmly invited. Students participating in track events must register with the PE department by 10 May.',
    category: 'sports',
    date: '4 May 2025',
    author: 'Sports Department',
    pinned: true,
  },
  {
    id: 3,
    title: 'School Closed — Ramzan',
    body: 'The school will remain closed on 12 May 2025 on account of Eid ul-Fitr. Regular classes will resume on 13 May 2025. Wish all celebrating families a blessed Eid Mubarak.',
    category: 'holiday',
    date: '3 May 2025',
    author: 'Administration',
  },
  {
    id: 4,
    title: 'Parent-Teacher Meeting — Grades 8–10',
    body: 'A PTM for students of Grades 8, 9, and 10 is scheduled for Saturday, 11 May 2025 between 9:00 AM and 12:00 PM. Parents are requested to collect their slot cards from the school office.',
    category: 'general',
    date: '2 May 2025',
    author: 'Academic Coordinator',
  },
  {
    id: 5,
    title: 'Inter-School Science Exhibition',
    body: 'Airaa Academy will host the District Inter-School Science Exhibition on 14 May 2025. Students from Grades 6–10 are encouraged to participate. Submit project proposals to your Science teacher by 8 May.',
    category: 'event',
    date: '1 May 2025',
    author: 'Science Department',
  },
  {
    id: 6,
    title: 'Library Book Return Reminder',
    body: 'All students are reminded to return borrowed library books before 9 May 2025. A fine of ₹5 per day will be charged for late returns. New books for Term 2 will be issued from 12 May onwards.',
    category: 'general',
    date: '30 Apr 2025',
    author: 'Library',
  },
  {
    id: 7,
    title: 'Mock Exams for Grade 10 — Week of 12 May',
    body: 'Full syllabus mock examinations for Grade 10 students will be conducted in the week of 12–16 May 2025. Admit cards will be issued on 10 May. Attendance is compulsory for all Grade 10 students.',
    category: 'exam',
    date: '29 Apr 2025',
    author: 'Examination Cell',
  },
  {
    id: 8,
    title: 'Yoga & Wellness Week',
    body: 'The school will observe Wellness Week from 19–23 May 2025. Daily morning yoga sessions will be held in the assembly ground. All students are expected to wear sports uniform during this week.',
    category: 'event',
    date: '28 Apr 2025',
    author: 'Health & Wellness Committee',
  },
];

const CATEGORY_META: Record<Exclude<Category, 'all'>, { label: string; color: string; bg: string }> = {
  general: { label: 'General',  color: '#4a9eff', bg: 'rgba(74,158,255,0.12)' },
  exam:    { label: 'Exam',     color: '#ff6b6b', bg: 'rgba(255,107,107,0.12)' },
  event:   { label: 'Event',    color: '#a594f9', bg: 'rgba(108,99,255,0.15)' },
  holiday: { label: 'Holiday',  color: '#51cf66', bg: 'rgba(81,207,102,0.12)' },
  sports:  { label: 'Sports',   color: '#fcc419', bg: 'rgba(252,196,25,0.12)' },
};

const TABS: { key: Category; label: string }[] = [
  { key: 'all',     label: 'All' },
  { key: 'general', label: 'General' },
  { key: 'exam',    label: 'Exams' },
  { key: 'event',   label: 'Events' },
  { key: 'holiday', label: 'Holidays' },
  { key: 'sports',  label: 'Sports' },
];

export function AnnouncementsPage() {
  const [tab, setTab] = useState<Category>('all');

  const pinned = ANNOUNCEMENTS.filter(a => a.pinned);
  const rest    = ANNOUNCEMENTS.filter(a => !a.pinned);

  const filtered = (tab === 'all' ? rest : rest.filter(a => a.category === tab));

  return (
    <div className="p-7 overflow-y-auto flex-1 animate-fadeIn">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-heading mb-2.5">Announcements</h1>
        <p className="text-text-dim text-sm">School-wide notices and updates</p>
      </div>

      {/* Pinned */}
      {pinned.length > 0 && (
        <div className="mb-6">
          <div className="text-[11px] font-bold text-text-dim uppercase tracking-widest mb-3">📌 Pinned</div>
          {pinned.map(a => (
            <AnnouncementCard key={a.id} a={a} />
          ))}
        </div>
      )}

      {/* Tabs */}
      <div className="flex border-b border-border-subtle mb-5 overflow-x-auto">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={clsx(
              'px-4 py-3 bg-transparent border-0 text-sm font-semibold border-b-2 transition-all duration-300 cursor-pointer whitespace-nowrap',
              tab === t.key ? 'text-brand border-b-brand' : 'text-text-dim border-b-transparent hover:text-text-body',
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-text-dim text-[13px]">No announcements in this category.</p>
      ) : (
        filtered.map(a => <AnnouncementCard key={a.id} a={a} />)
      )}
    </div>
  );
}

function AnnouncementCard({ a }: { a: Announcement }) {
  const [expanded, setExpanded] = useState(false);
  const meta = CATEGORY_META[a.category];

  return (
    <div
      className="bg-surface border border-border-subtle rounded-xl p-5 mb-3 transition-all duration-200 hover:border-brand hover:shadow-[0_4px_12px_rgba(108,99,255,0.10)] cursor-pointer"
      onClick={() => setExpanded(e => !e)}
    >
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span
              className="text-[11px] font-semibold px-2 py-0.5 rounded"
              style={{ background: meta.bg, color: meta.color }}
            >
              {meta.label}
            </span>
            {a.pinned && (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[rgba(252,196,25,0.12)] text-[#fcc419]">
                Pinned
              </span>
            )}
          </div>
          <h3 className="text-base font-semibold text-text-heading mb-1">{a.title}</h3>
          <p className={clsx('text-text-dim text-[13px] leading-relaxed', !expanded && 'line-clamp-2')}>
            {a.body}
          </p>
          {!expanded && (
            <span className="text-brand text-[12px] mt-1 inline-block">Read more</span>
          )}
        </div>
        <div className="text-right flex-shrink-0">
          <div className="text-[12px] text-text-dim">{a.date}</div>
          <div className="text-[12px] text-text-dim mt-0.5">{a.author}</div>
        </div>
      </div>
    </div>
  );
}

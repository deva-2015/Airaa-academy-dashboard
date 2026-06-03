import { useState } from 'react';
import clsx from 'clsx';
import { useApp } from '../../contexts/AppContext';
import { CLASS_NAMES } from '../../data/students';
import { faculty } from '../../data/faculty';
import { calcAvg, isMyStudent } from '../../utils/student';
import { getAttendanceStatus, getAttendanceColor } from '../../utils/attendance';
import { DataTable } from '../shared/DataTable';
import type { Faculty } from '../../types';

type Tab = 'students' | 'faculty';

export function StudentsPage() {
  const { state } = useApp();
  const [tab, setTab] = useState<Tab>('students');
  const [filterClass, setFilterClass] = useState<string>('all');

  const filtered = filterClass === 'all' ? state.students : state.students.filter(s => s.class === filterClass);

  const facultyCols = [
    { header: 'Name',       render: (f: Faculty) => f.name },
    { header: 'Subject',    render: (f: Faculty) => f.subject },
    { header: 'Classes',    render: (f: Faculty) => f.classes },
    { header: 'Experience', render: (f: Faculty) => f.experience },
  ];

  return (
    <div className="p-7 overflow-y-auto flex-1 animate-fadeIn">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-heading mb-2.5">Students & Faculty</h1>
        <p className="text-text-dim text-sm">Manage students and faculty members</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border-subtle mb-5">
        {(['students', 'faculty'] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx(
              'px-5 py-3 bg-transparent border-0 text-sm font-semibold border-b-2 transition-all duration-300 cursor-pointer',
              tab === t
                ? 'text-brand border-b-brand'
                : 'text-text-dim border-b-transparent hover:text-text-body',
            )}
          >
            {t === 'students' ? 'Students (400)' : 'Faculty (22)'}
          </button>
        ))}
      </div>

      {tab === 'students' && (
        <>
          {/* Class filter */}
          <div className="mb-4">
            <div className="text-xs text-text-dim mb-2 font-semibold tracking-[0.5px]">FILTER BY CLASS</div>
            <div className="flex flex-wrap gap-1.5">
              {['all', ...CLASS_NAMES].map(cls => (
                <button
                  key={cls}
                  onClick={() => setFilterClass(cls)}
                  className={clsx(
                    'px-3 py-1 rounded-full text-xs font-semibold border transition-all duration-200 cursor-pointer',
                    filterClass === cls
                      ? 'bg-[rgba(108,99,255,0.2)] border-brand text-brand-light'
                      : 'bg-surface-hover border-border-subtle text-text-dim hover:border-brand hover:text-text-body',
                  )}
                >
                  {cls === 'all' ? 'All' : cls}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr>
                  {['Name','Parent / Guardian','Class','Roll No.','Attendance','Avg Score'].map(h => (
                    <th key={h} className="bg-surface-deep text-text-dim px-3 py-3 text-left font-semibold border-b border-border-subtle">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => {
                  const avg = calcAvg(s);
                  const mine = isMyStudent(s, state.currentTeacher);
                  const scoresHidden = state.privacyOn && !mine && !!state.currentTeacher;
                  const status = getAttendanceStatus(s);
                  const statusColor = getAttendanceColor(status);
                  return (
                    <tr key={`${s.class}-${s.roll}`} className={clsx('hover:bg-surface', mine && 'bg-[rgba(108,99,255,0.07)]')}>
                      <td className="px-3 py-3 border-b border-border-subtle text-text-body">
                        {s.name}
                        {mine && <span className="text-[10px] bg-[rgba(108,99,255,0.2)] text-brand-light rounded px-1.5 py-0.5 ml-1.5">My Child</span>}
                      </td>
                      <td className="px-3 py-3 border-b border-border-subtle text-text-dim">{s.parentName}</td>
                      <td className="px-3 py-3 border-b border-border-subtle text-text-body">Grade {s.class}</td>
                      <td className="px-3 py-3 border-b border-border-subtle text-text-body">{s.roll}</td>
                      <td className="px-3 py-3 border-b border-border-subtle">
                        <span className="font-semibold" style={{ color: statusColor }}>{status}</span>
                      </td>
                      <td className="px-3 py-3 border-b border-border-subtle text-text-body">
                        {scoresHidden ? <span className="text-text-dim text-xs">🔒</span> : avg}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'faculty' && (
        <DataTable
          columns={facultyCols}
          rows={faculty}
          rowKey={f => f.name}
        />
      )}
    </div>
  );
}

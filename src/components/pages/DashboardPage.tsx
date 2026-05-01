import { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { Card, CardHeader } from '../shared/Card';
import { students } from '../../data/students';
import { calcAvg, isMyChild } from '../../utils/student';
import { getAttendanceStatus, getAttendanceColor } from '../../utils/attendance';

const STATS = [
  { id: 'total-students', label: 'Total Students', value: '400' },
  { id: 'total-faculty',  label: 'Faculty Members', value: '22' },
  { id: 'avg-attendance', label: 'Avg Attendance',  value: '87%' },
  { id: 'pending-fees',   label: 'Pending Fees',    value: String(students.filter(s => s.fees > 0).length) },
];

export function DashboardPage() {
  const { state } = useApp();
  const [query, setQuery] = useState('');

  const filtered = query
    ? students.filter(
        s =>
          s.name.toLowerCase().includes(query.toLowerCase()) ||
          s.class.toLowerCase().includes(query.toLowerCase()),
      )
    : students;

  return (
    <div className="p-7 overflow-y-auto flex-1 animate-fadeIn">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-heading mb-2.5">Dashboard</h1>
        <p className="text-text-dim text-sm">School Overview &amp; Analytics</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5 mb-7">
        {STATS.map(s => (
          <div key={s.id} className="bg-surface border border-border-subtle rounded-xl p-5 text-center">
            <div className="text-[32px] font-bold text-brand mb-1">{s.value}</div>
            <div className="text-text-dim text-[13px]">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Server logs */}
      <Card>
        <CardHeader title="Server Status & Activity Logs" />
        <div className="max-h-[300px] overflow-y-auto">
          {state.serverLogs.length === 0 ? (
            <div className="text-text-dim text-xs">Awaiting Airaa AI queries...</div>
          ) : (
            state.serverLogs.map((log, i) => (
              <div key={i} className="text-text-dim text-xs py-2 border-b border-border-subtle last:border-0">
                {log}
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Student list */}
      <div className="mt-7">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-text-heading">All Students</h2>
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search by name or class..."
            className="bg-surface-deep border border-border-subtle rounded-md text-text-body px-3.5 py-2 text-[13px] outline-none w-[220px] transition-colors duration-200 focus:border-brand"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="text-text-dim text-[13px] py-5">No students found.</div>
        ) : (
          filtered.map(s => {
            const avg = calcAvg(s);
            const mine = isMyChild(s, state.currentParent);
            const scoresHidden = state.privacyOn && !mine && !!state.currentParent;
            const status = getAttendanceStatus(s);
            const statusColor = getAttendanceColor(status);

            return (
              <div
                key={`${s.class}-${s.roll}`}
                className={`flex items-center gap-3.5 bg-surface border border-border-subtle rounded-xl px-[18px] py-3 mb-2.5 transition-all duration-200 hover:border-brand hover:shadow-[0_4px_12px_rgba(108,99,255,0.12)] ${mine ? 'bg-[rgba(108,99,255,0.07)]' : ''}`}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-brand to-brand-light flex items-center justify-center font-bold text-base text-white flex-shrink-0">
                  {s.name.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-text-heading truncate">
                    {s.name}
                    {mine && (
                      <span className="text-[10px] bg-[rgba(108,99,255,0.2)] text-brand-light rounded px-1.5 py-0.5 ml-1.5 align-middle">
                        My Child
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-text-dim mt-0.5">Grade {s.class} · Roll #{s.roll}</div>
                </div>
                <div className="flex gap-2.5 flex-shrink-0 items-center">
                  <span className="text-xs font-semibold" style={{ color: statusColor }}>{status}</span>
                  {scoresHidden ? (
                    <span className="text-text-dim text-xs flex items-center gap-1">🔒 Private</span>
                  ) : (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[rgba(108,99,255,0.15)] text-brand-light">
                      {avg} avg
                    </span>
                  )}
                  {mine && s.fees > 0 && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[rgba(255,107,107,0.12)] text-error">
                      ₹{(s.fees / 1000).toFixed(0)}k due
                    </span>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

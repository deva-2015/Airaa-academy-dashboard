import { useState } from 'react';
import { Card } from '../shared/Card';

type FilterClass = 'all' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10';

interface AttendanceRecord {
  name: string;
  cls: string;
  roll: number;
  present: number;
  total: number;
  lastAbsent: string;
}

const RECORDS: AttendanceRecord[] = [
  { name: 'Aarav Sharma',     cls: '1',  roll: 1,  present: 48, total: 52, lastAbsent: '2 May 2025' },
  { name: 'Ananya Singh',     cls: '1',  roll: 2,  present: 50, total: 52, lastAbsent: '28 Apr 2025' },
  { name: 'Arjun Patel',      cls: '2',  roll: 1,  present: 39, total: 52, lastAbsent: '1 May 2025' },
  { name: 'Kavya Nair',       cls: '2',  roll: 2,  present: 52, total: 52, lastAbsent: '—' },
  { name: 'Rohan Gupta',      cls: '3',  roll: 1,  present: 45, total: 52, lastAbsent: '30 Apr 2025' },
  { name: 'Disha Reddy',      cls: '3',  roll: 2,  present: 29, total: 52, lastAbsent: '3 May 2025' },
  { name: 'Mihir Verma',      cls: '4',  roll: 1,  present: 51, total: 52, lastAbsent: '10 Apr 2025' },
  { name: 'Shruti Iyer',      cls: '4',  roll: 2,  present: 40, total: 52, lastAbsent: '29 Apr 2025' },
  { name: 'Kabir Khan',       cls: '5',  roll: 1,  present: 35, total: 52, lastAbsent: '2 May 2025' },
  { name: 'Priya Mehta',      cls: '5',  roll: 2,  present: 50, total: 52, lastAbsent: '15 Apr 2025' },
  { name: 'Yash Joshi',       cls: '6',  roll: 1,  present: 47, total: 52, lastAbsent: '25 Apr 2025' },
  { name: 'Neha Desai',       cls: '6',  roll: 2,  present: 52, total: 52, lastAbsent: '—' },
  { name: 'Dhruv Kapoor',     cls: '7',  roll: 1,  present: 43, total: 52, lastAbsent: '1 May 2025' },
  { name: 'Meera Rao',        cls: '7',  roll: 2,  present: 48, total: 52, lastAbsent: '22 Apr 2025' },
  { name: 'Atharv Bhat',      cls: '8',  roll: 1,  present: 52, total: 52, lastAbsent: '—' },
  { name: 'Riya Chopra',      cls: '8',  roll: 2,  present: 31, total: 52, lastAbsent: '3 May 2025' },
  { name: 'Ishaan Mishra',    cls: '9',  roll: 1,  present: 46, total: 52, lastAbsent: '27 Apr 2025' },
  { name: 'Tanvi Pillai',     cls: '9',  roll: 2,  present: 50, total: 52, lastAbsent: '18 Apr 2025' },
  { name: 'Vivek Malhotra',   cls: '10', roll: 1,  present: 49, total: 52, lastAbsent: '26 Apr 2025' },
  { name: 'Zara Ahmed',       cls: '10', roll: 2,  present: 44, total: 52, lastAbsent: '30 Apr 2025' },
];

function pct(r: AttendanceRecord) {
  return Math.round((r.present / r.total) * 100);
}

function statusLabel(p: number) {
  if (p >= 90) return { label: 'Excellent', color: '#51cf66' };
  if (p >= 75) return { label: 'Good',      color: '#94d82d' };
  if (p >= 60) return { label: 'Average',   color: '#fcc419' };
  return               { label: 'Low',      color: '#ff6b6b' };
}

const CLASS_OPTIONS: FilterClass[] = ['all','1','2','3','4','5','6','7','8','9','10'];

const SUMMARY = [
  { label: 'Total Working Days', value: '52' },
  { label: 'School Avg Attendance', value: '88%' },
  { label: 'Students Below 75%', value: String(RECORDS.filter(r => pct(r) < 75).length) },
  { label: 'Perfect Attendance', value: String(RECORDS.filter(r => pct(r) === 100).length) },
];

export function AttendancePage() {
  const [filterClass, setFilterClass] = useState<FilterClass>('all');

  const rows = filterClass === 'all' ? RECORDS : RECORDS.filter(r => r.cls === filterClass);

  return (
    <div className="p-7 overflow-y-auto flex-1 animate-fadeIn">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-heading mb-2.5">Attendance</h1>
        <p className="text-text-dim text-sm">Student attendance records — Term 2, 2025</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(180px,1fr))] gap-5 mb-7">
        {SUMMARY.map(s => (
          <div key={s.label} className="bg-surface border border-border-subtle rounded-xl p-5 text-center">
            <div className="text-[28px] font-bold text-brand mb-1">{s.value}</div>
            <div className="text-text-dim text-[13px]">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filter */}
      <div className="flex items-center gap-3 mb-4">
        <label className="text-text-dim text-[13px]">Filter by Class:</label>
        <select
          value={filterClass}
          onChange={e => setFilterClass(e.target.value as FilterClass)}
          className="bg-surface border border-border-subtle text-text-body px-3.5 py-2 rounded-md text-[13px] outline-none cursor-pointer"
        >
          {CLASS_OPTIONS.map(c => (
            <option key={c} value={c}>{c === 'all' ? 'All Classes' : `Grade ${c}`}</option>
          ))}
        </select>
      </div>

      {/* Table */}
      <Card noPad>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr>
                {['Student', 'Class', 'Roll', 'Present', 'Total Days', 'Attendance %', 'Status', 'Last Absent'].map(h => (
                  <th key={h} className="bg-surface-deep text-text-dim px-4 py-3 text-left font-semibold border-b border-border-subtle">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(r => {
                const p = pct(r);
                const { label, color } = statusLabel(p);
                return (
                  <tr key={`${r.cls}-${r.roll}`} className="hover:bg-surface">
                    <td className="px-4 py-3 border-b border-border-subtle text-text-body font-medium">{r.name}</td>
                    <td className="px-4 py-3 border-b border-border-subtle text-text-body">Grade {r.cls}</td>
                    <td className="px-4 py-3 border-b border-border-subtle text-text-body">{r.roll}</td>
                    <td className="px-4 py-3 border-b border-border-subtle text-text-body">{r.present}</td>
                    <td className="px-4 py-3 border-b border-border-subtle text-text-body">{r.total}</td>
                    <td className="px-4 py-3 border-b border-border-subtle">
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-1.5 bg-surface-deep rounded-full overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${p}%`, backgroundColor: color }} />
                        </div>
                        <span className="font-semibold text-text-body">{p}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 border-b border-border-subtle">
                      <span className="font-semibold text-[12px]" style={{ color }}>{label}</span>
                    </td>
                    <td className="px-4 py-3 border-b border-border-subtle text-text-dim">{r.lastAbsent}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

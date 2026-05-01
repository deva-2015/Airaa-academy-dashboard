import { useState } from 'react';
import { timetableData, SUBJECT_COLORS } from '../../data/timetable';
import { Card } from '../shared/Card';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const CLASS_OPTIONS = [
  { group: 'Primary (Grade 1–5)',    values: ['1A','1B','2A','2B','3A','3B','4A','4B','5A','5B'] },
  { group: 'Secondary (Grade 6–10)', values: ['6A','6B','7A','7B','8A','8B','9A','9B','10A','10B'] },
];

export function TimetablePage() {
  const [selectedClass, setSelectedClass] = useState('1A');
  const schedule = timetableData.schedule[selectedClass] ?? [];

  return (
    <div className="p-7 overflow-y-auto flex-1 animate-fadeIn">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-heading mb-2.5">Timetable</h1>
        <p className="text-text-dim text-sm">Weekly class schedule</p>
      </div>

      <div className="flex items-center gap-3 mb-5">
        <label className="text-text-dim text-[13px]">Select Class:</label>
        <select
          value={selectedClass}
          onChange={e => setSelectedClass(e.target.value)}
          className="bg-surface border border-border-subtle text-text-body px-3.5 py-2 rounded-md text-[13px] outline-none cursor-pointer"
        >
          {CLASS_OPTIONS.map(g => (
            <optgroup key={g.group} label={g.group}>
              {g.values.map(v => (
                <option key={v} value={v}>Grade {v}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      <Card noPad>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px] min-w-[700px]">
            <thead>
              <tr>
                <th className="bg-surface-deep text-text-dim px-3 py-3 text-left font-semibold border-b border-border-subtle w-[110px]">Period</th>
                {DAYS.map(d => (
                  <th key={d} className="bg-surface-deep text-text-dim px-3 py-3 text-left font-semibold border-b border-border-subtle">{d}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timetableData.periods.map((period, pi) => {
                const isBreak = period.label.startsWith('Break') || period.label.startsWith('Lunch');
                if (isBreak) {
                  return (
                    <tr key={pi} className="bg-surface-deep">
                      <td className="px-3 py-2 text-text-dim text-[11px] font-semibold tracking-[0.5px]">{period.label}</td>
                      <td colSpan={5} className="px-3 py-2 text-center text-text-dim text-xs">
                        — {period.label.split(' ')[0]} —
                      </td>
                    </tr>
                  );
                }
                return (
                  <tr key={pi} className="hover:bg-surface">
                    <td className="px-3 py-3 border-b border-border-subtle text-text-dim text-[11px]">{period.label}</td>
                    {DAYS.map((_, di) => {
                      const subj = schedule[di]?.[pi] ?? '--';
                      const color = SUBJECT_COLORS[subj] ?? '#8b949e';
                      if (subj === '--') {
                        return <td key={di} className="px-3 py-3 border-b border-border-subtle text-text-dim">—</td>;
                      }
                      return (
                        <td key={di} className="px-3 py-3 border-b border-border-subtle">
                          <span
                            className="px-2.5 py-1 rounded text-xs font-semibold"
                            style={{ background: `${color}22`, color }}
                          >
                            {subj}
                          </span>
                        </td>
                      );
                    })}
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

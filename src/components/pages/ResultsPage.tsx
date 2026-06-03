import { useState } from 'react';
import clsx from 'clsx';
import { useApp } from '../../contexts/AppContext';
import { CLASS_NAMES } from '../../data/students';
import { calcAvg, calcTotal, isMyStudent } from '../../utils/student';
import { getGrade } from '../../utils/grades';
import { formatCurrency } from '../../utils/format';

type Tab = 'results' | 'fees';

const CLASS_FILTER_OPTIONS = ['all', ...CLASS_NAMES];

export function ResultsPage() {
  const { state } = useApp();
  const [tab, setTab] = useState<Tab>('results');
  const [filterClass, setFilterClass] = useState('all');

  const resultRows = filterClass === 'all' ? state.students : state.students.filter(s => s.class === filterClass);

  let feeRows = state.students.filter(s => s.fees > 0);
  if (state.privacyOn && state.currentTeacher) {
    feeRows = feeRows.filter(s => isMyStudent(s, state.currentTeacher));
  }

  return (
    <div className="p-7 overflow-y-auto flex-1 animate-fadeIn">
      <div className="mb-7">
        <h1 className="text-3xl font-bold text-text-heading mb-2.5">Results & Fees</h1>
        <p className="text-text-dim text-sm">Student results and fee status</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border-subtle mb-5">
        {(['results', 'fees'] as Tab[]).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={clsx(
              'px-5 py-3 bg-transparent border-0 text-sm font-semibold border-b-2 transition-all duration-300 cursor-pointer',
              tab === t ? 'text-brand border-b-brand' : 'text-text-dim border-b-transparent hover:text-text-body',
            )}
          >
            {t === 'results' ? 'Results' : 'Fees'}
          </button>
        ))}
      </div>

      {tab === 'results' && (
        <>
          <div className="flex items-center gap-3 mb-4">
            <label className="text-text-dim text-[13px]">Filter by Class:</label>
            <select
              value={filterClass}
              onChange={e => setFilterClass(e.target.value)}
              className="bg-surface border border-border-subtle text-text-body px-3.5 py-2 rounded-md text-[13px] outline-none cursor-pointer"
            >
              {CLASS_FILTER_OPTIONS.map(c => (
                <option key={c} value={c}>{c === 'all' ? 'All Classes' : c}</option>
              ))}
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[13px]">
              <thead>
                <tr>
                  {['Name','Class','Math','Science','English','Kannada','Hindi','Total','Grade','Status'].map(h => (
                    <th key={h} className="bg-surface-deep text-text-dim px-3 py-3 text-left font-semibold border-b border-border-subtle">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {resultRows.map(s => {
                  const total = calcTotal(s);
                  const avg = calcAvg(s);
                  const { grade, color } = getGrade(avg);
                  const pass = avg >= 50;
                  return (
                    <tr key={`${s.class}-${s.roll}`} className="hover:bg-surface">
                      <td className="px-3 py-3 border-b border-border-subtle text-text-body">{s.name}</td>
                      <td className="px-3 py-3 border-b border-border-subtle text-text-body">{s.class}</td>
                      <td className="px-3 py-3 border-b border-border-subtle text-text-body">{s.math}</td>
                      <td className="px-3 py-3 border-b border-border-subtle text-text-body">{s.science}</td>
                      <td className="px-3 py-3 border-b border-border-subtle text-text-body">{s.english}</td>
                      <td className="px-3 py-3 border-b border-border-subtle text-text-body">{s.kannada}</td>
                      <td className="px-3 py-3 border-b border-border-subtle text-text-body">{s.hindi}</td>
                      <td className="px-3 py-3 border-b border-border-subtle font-semibold text-text-body">{total}</td>
                      <td className="px-3 py-3 border-b border-border-subtle">
                        <span className="font-bold" style={{ color }}>{grade}</span>
                      </td>
                      <td className="px-3 py-3 border-b border-border-subtle">
                        <span className="font-semibold" style={{ color: pass ? '#51cf66' : '#ff6b6b' }}>
                          {pass ? 'Pass' : 'Fail'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'fees' && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-[13px]">
            <thead>
              <tr>
                {['Student Name','Class','Amount Due','Status'].map(h => (
                  <th key={h} className="bg-surface-deep text-text-dim px-3 py-3 text-left font-semibold border-b border-border-subtle">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {feeRows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-3 py-4 text-success text-center">
                    {state.currentTeacher ? `No pending fees for your child.` : 'No pending fees.'}
                  </td>
                </tr>
              ) : (
                feeRows.map(s => (
                  <tr key={`${s.class}-${s.roll}`} className="hover:bg-surface">
                    <td className="px-3 py-3 border-b border-border-subtle text-text-body">{s.name}</td>
                    <td className="px-3 py-3 border-b border-border-subtle text-text-body">Grade {s.class}</td>
                    <td className="px-3 py-3 border-b border-border-subtle text-text-body">{formatCurrency(s.fees)}</td>
                    <td className="px-3 py-3 border-b border-border-subtle font-semibold text-error">Pending</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

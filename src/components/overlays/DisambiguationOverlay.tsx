import clsx from 'clsx';
import { useApp } from '../../contexts/AppContext';
import { calcAvg } from '../../utils/student';
import { getAttendanceStatus, getAttendanceColor } from '../../utils/attendance';
import type { Student } from '../../types';

interface Props {
  onSelectStudent: (student: Student) => void;
}

export function DisambiguationOverlay({ onSelectStudent }: Props) {
  const { state, closeDisambig } = useApp();
  const matches = state.disambigMatches;
  const open = matches !== null;

  return (
    <div
      className={clsx(
        'fixed inset-0 bg-bg-base z-[2500] flex flex-col items-center justify-center',
        'transition-transform duration-[350ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
        open ? 'translate-y-0' : 'translate-y-full',
      )}
    >
      <div className="w-full max-w-[520px] px-6 py-10">
        <div className="text-4xl mb-4">🔍</div>
        <h2 className="text-2xl font-bold text-text-heading mb-2 font-sora">
          {matches ? `We found ${matches.length} students named "${matches[0].name}"` : ''}
        </h2>
        <p className="text-sm text-text-dim mb-8">
          Please select the correct student below to view their profile.
        </p>

        {matches?.map((student) => {
          const avg = calcAvg(student);
          const status = getAttendanceStatus(student);
          const statusColor = getAttendanceColor(status);

          return (
            <button
              key={`${student.class}-${student.roll}`}
              onClick={() => {
                closeDisambig();
                setTimeout(() => onSelectStudent(student), 300);
              }}
              className={clsx(
                'flex items-center gap-4 w-full text-left',
                'bg-surface border border-border-subtle rounded-xl px-5 py-4 mb-3',
                'cursor-pointer transition-all duration-200',
                'hover:border-brand hover:bg-[#1a1f35] hover:translate-x-1 hover:shadow-[0_4px_20px_rgba(108,99,255,0.15)]',
              )}
            >
              <div className="w-12 h-12 rounded-[10px] bg-gradient-to-br from-brand to-brand-light flex items-center justify-center text-xl font-bold text-white flex-shrink-0">
                {student.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="text-[15px] font-bold text-text-heading">{student.name}</div>
                <div className="text-[13px] text-text-dim mt-0.5">
                  Grade {student.class} &nbsp;·&nbsp; Roll #{student.roll} &nbsp;·&nbsp;
                  Avg {avg} &nbsp;·&nbsp;
                  <span style={{ color: statusColor }}>{status}</span>
                </div>
              </div>
              <span className="text-brand text-lg ml-auto">→</span>
            </button>
          );
        })}

        <button
          onClick={closeDisambig}
          className="mt-6 bg-transparent border border-border-subtle text-text-dim px-6 py-2.5 rounded-lg cursor-pointer text-[13px] transition-all duration-200 hover:border-brand hover:text-text-body"
        >
          ← Go Back
        </button>
      </div>
    </div>
  );
}

// Disambig must not be rendered at all when closed to keep DOM clean;
// but we need the slide-in animation, so we always render but translate.
// The parent (App) always renders this component.
export const DISAMBIG_ALWAYS_RENDERED = true;

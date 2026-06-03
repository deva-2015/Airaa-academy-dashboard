import { useEffect, useState } from 'react';
import clsx from 'clsx';
import type { Student, ParentAccount } from '../../types';

interface AccessRequestDetail {
  student: Student;
  targetParent: ParentAccount | { id: string; name: string; initial: string };
  requestId: string;
  requesterName: string;
}

interface Props {
  onRespond: (requestId: string, student: Student, approved: boolean, targetParentName: string) => void;
}

export function PhoneNotification({ onRespond }: Props) {
  const [detail, setDetail] = useState<AccessRequestDetail | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handler(e: Event) {
      const ev = e as CustomEvent<AccessRequestDetail>;
      setDetail(ev.detail);
      setVisible(true);
    }
    window.addEventListener('aira-access-request', handler);
    return () => window.removeEventListener('aira-access-request', handler);
  }, []);

  function respond(approved: boolean) {
    if (!detail) return;
    onRespond(detail.requestId, detail.student, approved, detail.targetParent.name);
    setVisible(false);
  }

  return (
    <div
      className={clsx(
        'fixed top-5 right-5 w-[320px] bg-[rgba(30,32,40,0.97)] border border-border-subtle rounded-2xl p-4 z-[8000]',
        'shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur-[12px]',
        'transition-transform duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)]',
        visible ? 'translate-x-0' : 'translate-x-[360px]',
      )}
    >
      {detail && (
        <>
          {/* App header row */}
          <div className="flex items-center gap-2 mb-2.5">
            <div className="w-7 h-7 bg-gradient-to-br from-brand to-brand-light rounded-lg flex items-center justify-center text-[11px] font-bold text-white flex-shrink-0">
              AA
            </div>
            <div className="flex-1">
              <div className="text-xs font-semibold text-text-body">Airaa Academy</div>
              <div className="text-[11px] text-text-dim">now</div>
            </div>
          </div>

          <div className="text-[13px] font-semibold text-[#e6edf3] mb-1">📲 Access Request</div>
          <div className="text-xs text-text-dim mb-2.5">
            <span className="text-text-body font-medium">{detail.requesterName}</span>
            {' '}wants to view{' '}
            <span className="text-brand font-semibold">{detail.student.name}</span>'s files
            {' '}(Grade {detail.student.class} · Roll #{detail.student.roll}).
          </div>

          <div className="bg-surface-deep border border-border-subtle rounded-xl px-3 py-2.5 mb-3">
            <div className="text-[11px] text-text-dim mb-0.5">Notification sent to</div>
            <div className="text-[13px] text-[#e6edf3] font-semibold">{detail.targetParent.name}</div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => respond(false)}
              className="flex-1 py-2 bg-[#ff6b6b22] border border-[#ff6b6b55] rounded-lg text-error text-xs font-semibold cursor-pointer"
            >
              Decline
            </button>
            <button
              onClick={() => respond(true)}
              className="flex-1 py-2 bg-[#51cf6622] border border-[#51cf6655] rounded-lg text-success text-xs font-semibold cursor-pointer"
            >
              Accept
            </button>
          </div>
        </>
      )}
    </div>
  );
}

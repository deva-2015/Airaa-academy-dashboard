import clsx from 'clsx';
import { useApp } from '../../contexts/AppContext';
import { fmtTime } from '../../utils/format';
import type { Notification } from '../../types';

interface Props {
  onClear: () => void;
  onClose: () => void;
}

function iconClass(n: Notification): string {
  if (n.status === 'granted') return 'from-success to-success-light';
  if (n.status === 'declined') return 'from-error to-[#ff8787]';
  if (n.type === 'outgoing') return 'from-orange to-[#ffb55c]';
  return 'from-brand to-brand-light';
}

function iconEmoji(n: Notification): string {
  if (n.type === 'outgoing') return '📤';
  if (n.status === 'granted') return '✅';
  if (n.status === 'declined') return '❌';
  return '📥';
}

export function NotificationPanel({ onClear, onClose }: Props) {
  const { state, updateNotification, setPendingOutgoing } = useApp();
  const { notifications } = state;

  function respondFromPanel(notifId: string, approved: boolean) {
    const n = notifications.find(x => x.id === notifId);
    if (!n) return;
    const targetName = state.currentParent?.name ?? 'You';
    // Broadcast response
    try {
      const ch = new BroadcastChannel('aira-academy');
      ch.postMessage({ type: 'access-response', requestId: n.requestId, approved, targetParentName: targetName });
      ch.close();
    } catch { /* ignore */ }
    updateNotification(n.requestId, { status: approved ? 'granted' : 'declined', unread: false });
    if (!approved) setPendingOutgoing(null);
    onClose();
  }

  return (
    <div className="w-[360px] max-h-[480px] bg-surface border border-border-subtle rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.4)] overflow-hidden flex flex-col">
      <div className="px-[18px] py-3.5 border-b border-border-subtle flex items-center justify-between">
        <span className="text-sm font-bold text-text-heading">Notifications</span>
        <button
          onClick={onClear}
          className="bg-transparent border-none text-text-dim text-xs cursor-pointer underline hover:text-text-body"
        >
          Clear all
        </button>
      </div>

      <div className="overflow-y-auto flex-1">
        {notifications.length === 0 ? (
          <div className="px-[18px] py-8 text-center text-text-dim text-[13px]">
            No notifications yet
          </div>
        ) : (
          notifications.map(n => (
            <div
              key={n.id}
              className={clsx(
                'px-[18px] py-3 border-b border-[#21262d] flex gap-3',
                n.unread && 'bg-[rgba(108,99,255,0.06)]',
              )}
            >
              <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${iconClass(n)} flex items-center justify-center text-sm font-bold flex-shrink-0`}>
                {iconEmoji(n)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[13px] font-semibold text-text-heading mb-0.5">{n.title}</div>
                <div className="text-xs text-text-dim leading-snug">{n.msg}</div>

                {n.status !== 'pending' && (
                  <span className={clsx(
                    'text-[10px] font-bold px-2 py-0.5 rounded mt-1.5 inline-block',
                    n.status === 'granted' && 'bg-[#51cf6622] text-success',
                    n.status === 'declined' && 'bg-[#ff6b6b22] text-error',
                  )}>
                    {n.status === 'granted' ? 'Granted' : 'Declined'}
                  </span>
                )}
                {n.status === 'pending' && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded mt-1.5 inline-block bg-[#ff9f4322] text-orange">
                    Pending
                  </span>
                )}

                {n.type === 'incoming' && n.status === 'pending' && (
                  <div className="flex gap-1.5 mt-2">
                    <button
                      onClick={() => respondFromPanel(n.id, false)}
                      className="flex-1 py-1.5 rounded-md border border-[#ff6b6b55] bg-[#ff6b6b22] text-error text-[11px] font-semibold cursor-pointer"
                    >
                      Decline
                    </button>
                    <button
                      onClick={() => respondFromPanel(n.id, true)}
                      className="flex-1 py-1.5 rounded-md border border-[#51cf6655] bg-[#51cf6622] text-success text-[11px] font-semibold cursor-pointer"
                    >
                      Accept
                    </button>
                  </div>
                )}

                <div className="text-[10px] text-[#6e7681] mt-1">{fmtTime(n.ts)}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

import clsx from 'clsx';
import { useApp } from '../../contexts/AppContext';
import type { PageId } from '../../types';

interface NavItem {
  id: PageId;
  label: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',     label: '📊 Dashboard' },
  { id: 'students',      label: '👥 Students & Faculty' },
  { id: 'classes',       label: '📚 Classes' },
  { id: 'timetable',     label: '⏰ Timetable' },
  { id: 'results',       label: '📈 Results & Fees' },
  { id: 'attendance',    label: '✓ Attendance' },
  { id: 'assignments',   label: '📝 Assignments' },
  { id: 'sports',        label: '🏆 Sports' },
  { id: 'announcements', label: '📢 Announcements' },
  { id: 'server',        label: '🖥️ School Server' },
  { id: 'settings',      label: '⚙️ Settings' },
];

export function Sidebar() {
  const { state, setPage } = useApp();

  return (
    <aside className="w-[250px] bg-gradient-to-br from-surface to-surface-deep border-r border-border-subtle overflow-y-auto py-5 flex-shrink-0 transition-all duration-300">
      <div className="px-5 pb-7 border-b border-border-subtle mb-5">
        <div className="w-10 h-10 bg-gradient-to-br from-brand to-brand-light rounded-lg flex items-center justify-center font-bold text-white mb-2.5">
          AA
        </div>
        <div className="text-base font-bold text-text-heading mb-1">Aira Academy</div>
        <div className="text-xs text-text-dim">Bangalore, India</div>
      </div>

      <nav>
        {NAV_ITEMS.map(item => (
          <div
            key={item.id}
            onClick={() => setPage(item.id)}
            className={clsx(
              'px-5 py-3 mx-2.5 rounded-md cursor-pointer text-sm transition-all duration-300 border-l-[3px]',
              state.activePage === item.id
                ? 'bg-[rgba(108,99,255,0.15)] text-brand border-l-brand'
                : 'text-text-dim border-l-transparent hover:bg-surface-hover hover:text-text-body',
            )}
          >
            {item.label}
          </div>
        ))}
      </nav>
    </aside>
  );
}

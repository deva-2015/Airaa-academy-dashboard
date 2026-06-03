import clsx from 'clsx';
import {
  LayoutDashboard, Users, BookOpen, CalendarDays, BarChart2,
  ClipboardCheck, FileText, Trophy, Megaphone, Server, Settings, type LucideIcon,
} from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import type { PageId } from '../../types';

interface NavItem {
  id: PageId;
  label: string;
  Icon: LucideIcon;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard',     label: 'Dashboard',        Icon: LayoutDashboard },
  { id: 'students',      label: 'Students & Faculty', Icon: Users },
  { id: 'classes',       label: 'Classes',           Icon: BookOpen },
  { id: 'timetable',     label: 'Timetable',         Icon: CalendarDays },
  { id: 'results',       label: 'Results & Fees',    Icon: BarChart2 },
  { id: 'attendance',    label: 'Attendance',        Icon: ClipboardCheck },
  { id: 'assignments',   label: 'Assignments',       Icon: FileText },
  { id: 'sports',        label: 'Sports',            Icon: Trophy },
  { id: 'announcements', label: 'Announcements',     Icon: Megaphone },
  { id: 'server',        label: 'School Server',     Icon: Server },
  { id: 'settings',      label: 'Settings',          Icon: Settings },
];

export function Sidebar() {
  const { state, setPage } = useApp();

  return (
    <aside className="w-[250px] bg-white border-r border-gray-200 overflow-y-auto py-5 flex-shrink-0 transition-all duration-300">
      <div className="px-5 pb-7 border-b border-gray-200 mb-5">
        <img src="/logo.png" alt="Airaa Academy" className="w-12 h-12 object-contain mb-2.5" />
        <div className="text-base font-bold text-gray-900 mb-1">Airaa Academy</div>
        <div className="text-xs text-gray-500">Bangalore, India</div>
      </div>

      <nav>
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const active = state.activePage === id;
          return (
            <div
              key={id}
              onClick={() => setPage(id)}
              className={clsx(
                'flex items-center gap-3 px-4 py-2.5 mx-2.5 rounded-md cursor-pointer text-sm transition-all duration-300 border-l-[3px]',
                active
                  ? 'bg-indigo-50 text-brand border-l-brand'
                  : 'text-gray-600 border-l-transparent hover:bg-gray-50 hover:text-gray-900',
              )}
            >
              <Icon size={16} strokeWidth={1.75} />
              {label}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

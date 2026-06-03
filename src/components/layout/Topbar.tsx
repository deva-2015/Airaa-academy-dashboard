import React, { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { useApp } from '../../contexts/AppContext';
import { NotificationPanel } from '../notifications/NotificationPanel';
import type { BroadcastMessage } from '../../types';

const PAGE_TITLES: Record<string, string> = {
  dashboard:     'Dashboard',
  students:      'Students & Faculty',
  classes:       'Classes',
  timetable:     'Timetable',
  results:       'Results & Fees',
  attendance:    'Attendance',
  assignments:   'Assignments',
  sports:        'Sports',
  announcements: 'Announcements',
  server:        'School Server',
  settings:      'Settings',
};

interface TopbarProps {
  onGearClick: () => void;
  onRelay: (msg: BroadcastMessage) => void;
}

export function Topbar({ onGearClick, onRelay }: TopbarProps) {
  const { state, setChatOpen, markAllRead, clearNotifications } = useApp();
  const [panelOpen, setPanelOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const bellRef = useRef<HTMLButtonElement>(null);

  const unreadCount = state.notifications.filter(n => n.unread).length;

  const title = state.currentTeacher
    ? `Welcome, ${state.currentTeacher.name}`
    : PAGE_TITLES[state.activePage] ?? 'Airaa Academy';

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        panelOpen &&
        panelRef.current &&
        bellRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        !bellRef.current.contains(e.target as Node)
      ) {
        setPanelOpen(false);
      }
    }
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [panelOpen]);

  function handleBellClick(e: React.MouseEvent) {
    e.stopPropagation();
    const next = !panelOpen;
    setPanelOpen(next);
    if (next) markAllRead();
  }

  return (
    <header className="bg-white border-b border-gray-200 px-7 flex justify-between items-center h-[70px] relative flex-shrink-0">
      <span className="text-lg font-semibold text-gray-900">{title}</span>

      <div className="flex gap-4 items-center">
        <button
          onClick={() => setChatOpen(true)}
          className="bg-gradient-to-br from-brand to-brand-light text-white border-0 px-5 py-2.5 rounded-md cursor-pointer text-[13px] font-semibold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_16px_rgba(108,99,255,0.3)]"
        >
          ✦ Meet Airaa AI
        </button>

        {/* Notification bell */}
        <button
          ref={bellRef}
          onClick={handleBellClick}
          className="relative w-[34px] h-[34px] rounded-lg bg-gray-100 border border-gray-200 text-gray-900 text-base flex items-center justify-center cursor-pointer transition-all duration-200 hover:bg-gray-200 hover:border-brand"
          title="Notifications"
        >
          🔔
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-4 h-4 rounded-full bg-error text-white text-[10px] font-bold flex items-center justify-center px-1">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>

        {/* Student avatar */}
        <div
          onClick={onGearClick}
          title="Your Account"
          className={clsx(
            'w-[34px] h-[34px] rounded-lg flex items-center justify-center text-[13px] font-bold text-white cursor-pointer',
            'bg-gradient-to-br from-brand to-brand-light',
          )}
        >
          {state.currentTeacher?.initial ?? '?'}
        </div>

        {/* Gear */}
        <button
          onClick={onGearClick}
          title="Settings"
          className="w-[38px] h-[38px] bg-gray-100 border border-gray-200 rounded-lg text-gray-600 cursor-pointer text-[17px] flex items-center justify-center transition-all duration-200 hover:border-brand hover:text-brand"
        >
          ⚙
        </button>
      </div>

      {/* Notification panel */}
      {panelOpen && (
        <div ref={panelRef} className="absolute top-[60px] right-7 z-[1000]">
          <NotificationPanel
            onClear={() => { clearNotifications(); }}
            onClose={() => setPanelOpen(false)}
            onRelay={onRelay}
          />
        </div>
      )}
    </header>
  );
}

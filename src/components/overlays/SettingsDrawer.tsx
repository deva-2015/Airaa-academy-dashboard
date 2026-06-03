import React from 'react';
import clsx from 'clsx';
import { useApp } from '../../contexts/AppContext';
import { Toggle } from '../shared/Toggle';

interface Props {
  open: boolean;
  onClose: () => void;
}

interface SettingsItemProps {
  icon: string;
  label: string;
  sub?: string;
  right?: React.ReactNode;
  onClick?: () => void;
  danger?: boolean;
}

function SettingsItem({ icon, label, sub, right, onClick, danger }: SettingsItemProps) {
  return (
    <div
      onClick={onClick}
      className={clsx(
        'flex items-center justify-between py-3 border-b border-[#21262d] last:border-0',
        onClick && 'cursor-pointer',
      )}
    >
      <div className="flex items-center gap-2.5">
        <span className="text-base w-5 text-center">{icon}</span>
        <div>
          <div className={clsx('text-[13px] font-medium', danger ? 'text-error' : 'text-text-body')}>
            {label}
          </div>
          {sub && <div className="text-[11px] text-text-dim mt-0.5">{sub}</div>}
        </div>
      </div>
      {right}
    </div>
  );
}

function SectionLabel({ children }: { children: string }) {
  return (
    <div className="text-[11px] font-bold text-text-dim tracking-[0.6px] uppercase mb-2.5">
      {children}
    </div>
  );
}

const SmallBtn = ({ children }: { children: string }) => (
  <button className="text-[11px] text-brand-light bg-[rgba(108,99,255,0.12)] border border-[#6c63ff44] rounded px-2.5 py-1 cursor-pointer transition-all duration-200 hover:bg-[rgba(108,99,255,0.25)]">
    {children}
  </button>
);

export function SettingsDrawer({ open, onClose }: Props) {
  const { state, logout } = useApp();
  const { currentTeacher } = state;


  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={clsx(
          'fixed inset-0 bg-black/60 z-[3000] transition-opacity duration-300',
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none',
        )}
      />

      {/* Drawer */}
      <div
        className={clsx(
          'fixed top-0 right-0 w-[340px] h-screen bg-surface border-l border-border-subtle z-[3001]',
          'flex flex-col overflow-y-auto',
          'transition-transform duration-[350ms] cubic-bezier(0.4,0,0.2,1)',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        {/* Header */}
        <div className="px-6 py-[22px] border-b border-border-subtle flex justify-between items-center sticky top-0 bg-surface z-10">
          <span className="text-base font-bold text-text-heading">⚙ Settings</span>
          <button
            onClick={onClose}
            className="bg-surface-hover border border-border-subtle text-text-body w-[30px] h-[30px] rounded-md cursor-pointer text-base flex items-center justify-center transition-all duration-200 hover:bg-border-subtle"
          >
            ×
          </button>
        </div>

        {/* Account cards */}
        {currentTeacher && (
          <div className="mx-4 mt-4 flex flex-col gap-3">
            {/* Parent row */}
            <div className="bg-gradient-to-br from-[#1a1535] to-surface border border-[#6c63ff44] rounded-xl p-4">
              <div className="text-[10px] text-brand font-bold font-mono tracking-[0.5px] mb-1">{currentTeacher.id}</div>
              <div className="text-[10px] text-text-dim uppercase tracking-[0.5px] mb-0.5">Teacher Profile</div>
              <div className="text-[15px] font-bold text-text-heading">{currentTeacher.name}</div>
            </div>

            {/* Child row — clearly separated */}
            <div className="bg-surface-deep border border-border-subtle rounded-xl p-4">
              <div className="text-[10px] text-text-dim uppercase tracking-[0.5px] mb-1">Teacher Info</div>
              {currentTeacher ? (
                <>
                  <div className="text-[15px] font-bold text-text-heading">{currentTeacher.name}</div>
                  <div className="text-xs text-text-dim mt-1">{currentTeacher.subject} &nbsp;·&nbsp; {currentTeacher.id}</div>
                </>
              ) : (
                <div className="text-xs text-text-dim">Not logged in</div>
              )}
            </div>
          </div>
        )}

        {/* Security */}
        <div className="px-6 pt-4 pb-2">
          <SectionLabel>Security</SectionLabel>
          <SettingsItem
            icon="🛡"
            label="Two-Factor Auth"
            sub="Extra login security"
            right={<Toggle on={false} onChange={() => undefined} />}
          />
        </div>

        {/* Notifications */}
        <div className="px-6 pt-4 pb-2">
          <SectionLabel>Notifications</SectionLabel>
          <SettingsItem
            icon="📧"
            label="Email Alerts"
            sub="Fee reminders & results"
            right={<Toggle on={true} onChange={() => undefined} />}
          />
          <SettingsItem
            icon="📱"
            label="SMS Alerts"
            sub="Attendance & announcements"
            right={<Toggle on={false} onChange={() => undefined} />}
          />
        </div>

        {/* Preferences */}
        <div className="px-6 pt-4 pb-2">
          <SectionLabel>Preferences</SectionLabel>
          <SettingsItem
            icon="🌐"
            label="Language"
            right={
              <select className="bg-surface-deep border border-border-subtle text-text-body px-2 py-1 rounded text-xs outline-none">
                <option>English</option>
                <option>Hindi</option>
                <option>Kannada</option>
              </select>
            }
          />
          <SettingsItem icon="📄" label="Download Report Card" right={<SmallBtn>Export PDF</SmallBtn>} />
          <SettingsItem icon="🔑" label="Change Password" right={<SmallBtn>Update</SmallBtn>} />
        </div>

        {/* Support */}
        <div className="px-6 pt-4 pb-2">
          <SectionLabel>Support</SectionLabel>
          <SettingsItem icon="💬" label="Help & Support" sub="admin@airaacademy.in" />
          <SettingsItem icon="ℹ" label="About Airaa Academy" sub="v2.1.0 · 2025–26" />
          <SettingsItem
            icon="🚪"
            label="Log Out"
            danger
            onClick={() => { onClose(); logout(); }}
          />
        </div>
      </div>
    </>
  );
}

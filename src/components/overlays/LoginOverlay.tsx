import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { parentAccounts } from '../../data/parents';
import { students } from '../../data/students';

export function LoginOverlay() {
  const { state, login } = useApp();
  const [parentId, setParentId] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState(false);

  if (state.currentParent) return null;

  function attempt() {
    const id = parentId.trim().toUpperCase();
    const pass = password.trim();
    const match = parentAccounts.find(p => p.id === id && p.password === pass);
    if (!match) { setError(true); return; }
    setError(false);

    // Ensure child name is applied (parents.ts does this at module load, but guard here)
    if (match.childName) {
      const child = students.find(s => s.class === match.childClass && s.roll === match.childRoll);
      if (child) child.name = match.childName;
    }
    login(match);
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter') attempt();
  }

  return (
    <div className="fixed inset-0 bg-bg-base z-[9000] flex items-center justify-center flex-col">
      <div className="bg-surface border border-border-subtle rounded-2xl p-10 w-[420px] max-w-[95vw]">
        {/* Logo */}
        <div className="flex items-center gap-3 mb-7">
          <div className="w-11 h-11 bg-gradient-to-br from-brand to-brand-light rounded-xl flex items-center justify-center font-bold text-base text-white">
            AA
          </div>
          <div>
            <div className="text-lg font-bold text-text-heading">Aira Academy</div>
            <div className="text-xs text-text-dim">Bangalore, India</div>
          </div>
        </div>

        <div className="text-[22px] font-bold text-text-heading mb-1.5">Parent Portal</div>
        <div className="text-[13px] text-text-dim mb-7">Sign in with your Parent ID and password</div>

        {/* Parent ID */}
        <div className="mb-4">
          <label className="block text-xs text-text-dim font-semibold mb-1.5">Parent ID</label>
          <input
            value={parentId}
            onChange={e => { setParentId(e.target.value); setError(false); }}
            onKeyDown={handleKey}
            type="text"
            placeholder="e.g. AIRA-PAR-001"
            autoComplete="off"
            className="w-full bg-surface-deep border border-border-subtle rounded-lg text-text-heading px-3.5 py-3 text-sm outline-none transition-colors duration-200 focus:border-brand box-border"
          />
        </div>

        {/* Password */}
        <div className="mb-2">
          <label className="block text-xs text-text-dim font-semibold mb-1.5">Password</label>
          <div className="relative">
            <input
              value={password}
              onChange={e => { setPassword(e.target.value); setError(false); }}
              onKeyDown={handleKey}
              type={showPass ? 'text' : 'password'}
              placeholder="Enter your password"
              className="w-full bg-surface-deep border border-border-subtle rounded-lg text-text-heading px-3.5 py-3 pr-11 text-sm outline-none transition-colors duration-200 focus:border-brand box-border"
            />
            <button
              type="button"
              onClick={() => setShowPass(v => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-transparent border-none cursor-pointer text-text-dim text-base leading-none transition-colors duration-200 hover:text-text-body"
            >
              {showPass ? '🙈' : '👁'}
            </button>
          </div>
        </div>

        <button
          onClick={attempt}
          className="w-full bg-gradient-to-br from-brand to-brand-light border-none rounded-lg text-white py-3.5 text-sm font-bold cursor-pointer mt-2 transition-opacity duration-200 hover:opacity-90"
        >
          Sign In
        </button>

        {error && (
          <p className="text-error text-xs mt-2.5 text-center">
            Invalid Parent ID or password. Please try again.
          </p>
        )}
      </div>
    </div>
  );
}

import { useApp } from '../../contexts/AppContext';

export function PrivacyBanner() {
  const { state } = useApp();
  if (!state.privacyOn || !state.currentParent) return null;

  return (
    <div className="bg-gradient-to-r from-[#1a1535] to-surface border-b border-[#6c63ff44] px-7 py-2 text-xs text-brand-light flex items-center gap-2">
      🔒 Privacy Server is ON — other students&apos; fees and scores are hidden from your view.
    </div>
  );
}

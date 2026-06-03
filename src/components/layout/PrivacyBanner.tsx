import { useApp } from '../../contexts/AppContext';

export function PrivacyBanner() {
  const { state } = useApp();
  if (!state.privacyOn || !state.currentTeacher) return null;

  return (
    <div className="bg-indigo-50 border-b border-indigo-200 px-7 py-2 text-xs text-indigo-700 flex items-center gap-2">
      Privacy mode is ON — other students&apos; fees and scores are hidden from your view.
    </div>
  );
}

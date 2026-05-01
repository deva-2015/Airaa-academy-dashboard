import { useState } from 'react';
import { AppProvider } from './contexts/AppContext';
import { useAccessRequest } from './hooks/useAccessRequest';
import { useChatbot } from './hooks/useChatbot';
import { useApp } from './contexts/AppContext';

import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';
import { PrivacyBanner } from './components/layout/PrivacyBanner';

import { LoginOverlay } from './components/overlays/LoginOverlay';
import { SettingsDrawer } from './components/overlays/SettingsDrawer';
import { StudentProfile } from './components/overlays/StudentProfile';
import { DisambiguationOverlay } from './components/overlays/DisambiguationOverlay';
import { PhoneNotification } from './components/overlays/PhoneNotification';
import { AiraaChat } from './components/chat/AiraaChat';

import { DashboardPage } from './components/pages/DashboardPage';
import { StudentsPage } from './components/pages/StudentsPage';
import { ClassesPage } from './components/pages/ClassesPage';
import { TimetablePage } from './components/pages/TimetablePage';
import { ResultsPage } from './components/pages/ResultsPage';
import { SportsPage } from './components/pages/SportsPage';
import { PlaceholderPage } from './components/pages/PlaceholderPage';
import { ServerPage } from './components/pages/ServerPage';

import type { Student } from './types';

// ── Inner app — has access to AppContext ──────────────────────────────────────

function InnerApp() {
  const { state, openProfile } = useApp();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const { requestStudentAccess, respondToRequest, isApproved } = useAccessRequest();
  const { messages, sendMessage } = useChatbot({ requestStudentAccess, isApproved });

  function handleSelectDisambig(student: Student) {
    if (state.currentParent && !isApproved(student)) {
      const isMine =
        student.class === state.currentParent.childClass &&
        student.roll === state.currentParent.childRoll;
      if (!isMine) {
        requestStudentAccess(student);
        return;
      }
    }
    openProfile(student);
  }

  function handlePhoneRespond(
    requestId: string,
    student: Student,
    approved: boolean,
    targetParentName: string,
  ) {
    respondToRequest(requestId, student, approved, targetParentName);
  }

  const page = state.activePage;

  return (
    <div className="flex h-screen overflow-hidden bg-bg-base text-text-body">
      {/* Login — shown when not authenticated */}
      <LoginOverlay />

      {/* Main layout — only visible when logged in */}
      {state.currentParent && (
        <>
          <Sidebar />
          <div className="flex flex-col flex-1 overflow-hidden">
            <PrivacyBanner />
            <Topbar onGearClick={() => setSettingsOpen(true)} />
            <main className="flex-1 overflow-hidden flex flex-col">
              {page === 'dashboard'     && <DashboardPage />}
              {page === 'students'      && <StudentsPage />}
              {page === 'classes'       && <ClassesPage />}
              {page === 'timetable'     && <TimetablePage />}
              {page === 'results'       && <ResultsPage />}
              {page === 'attendance'    && <PlaceholderPage title="Attendance"    subtitle="Student attendance records"     message="Attendance records coming soon..." />}
              {page === 'assignments'   && <PlaceholderPage title="Assignments"   subtitle="Manage student assignments"    message="Assignments feature coming soon..." />}
              {page === 'sports'        && <SportsPage />}
              {page === 'announcements' && <PlaceholderPage title="Announcements" subtitle="School-wide announcements"     message="Announcements feature coming soon..." />}
              {page === 'server'        && <ServerPage />}
              {page === 'settings'      && <PlaceholderPage title="Settings"      subtitle="Manage dashboard settings"     message="Use the ⚙ button in the top bar to open Settings." />}
            </main>
          </div>

          {/* Overlays */}
          <SettingsDrawer open={settingsOpen} onClose={() => setSettingsOpen(false)} />
          <StudentProfile />
          <DisambiguationOverlay onSelectStudent={handleSelectDisambig} />
          <PhoneNotification onRespond={handlePhoneRespond} />

          {/* Floating chat */}
          <AiraaChat messages={messages} onSend={sendMessage} />
        </>
      )}
    </div>
  );
}

// ── Root export — wraps with provider ────────────────────────────────────────

export default function App() {
  return (
    <AppProvider>
      <InnerApp />
    </AppProvider>
  );
}

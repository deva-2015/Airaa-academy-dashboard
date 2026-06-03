import {
  createContext,
  useContext,
  useReducer,
  useCallback,
  type ReactNode,
  type Dispatch,
} from 'react';
import type { PageId, Student, Notification } from '../types';
import type { TeacherAccount } from '../data/teachers';
import { generateMockStudents } from '../data/mockStudents';

// ── State ─────────────────────────────────────────────────────────────────────

export interface AppState {
  currentTeacher: TeacherAccount | null;
  students: Student[];
  privacyOn: boolean;
  activePage: PageId;
  notifications: Notification[];
  approvedStudents: Set<string>;
  pendingOutgoing: { id: string; student: Student } | null;
  chatOpen: boolean;
  profileStudent: Student | null;
  disambigMatches: Student[] | null;
  serverLogs: string[];
}

const initialState: AppState = {
  currentTeacher: null,
  students: [],
  privacyOn: true,
  activePage: 'dashboard',
  notifications: [],
  approvedStudents: new Set(),
  pendingOutgoing: null,
  chatOpen: false,
  profileStudent: null,
  disambigMatches: null,
  serverLogs: [],
};

// ── Actions ───────────────────────────────────────────────────────────────────

export type AppAction =
  | { type: 'LOGIN'; teacher: TeacherAccount }
  | { type: 'LOGOUT' }
  | { type: 'SET_PAGE'; page: PageId }
  | { type: 'SET_PRIVACY'; on: boolean }
  | { type: 'SET_CHAT_OPEN'; open: boolean }
  | { type: 'OPEN_PROFILE'; student: Student }
  | { type: 'CLOSE_PROFILE' }
  | { type: 'OPEN_DISAMBIG'; matches: Student[] }
  | { type: 'CLOSE_DISAMBIG' }
  | { type: 'ADD_NOTIFICATION'; notification: Notification }
  | { type: 'UPDATE_NOTIFICATION'; requestId: string; patch: Partial<Notification> }
  | { type: 'CLEAR_NOTIFICATIONS' }
  | { type: 'MARK_ALL_READ' }
  | { type: 'SET_PENDING_OUTGOING'; pending: { id: string; student: Student } | null }
  | { type: 'APPROVE_STUDENT'; key: string }
  | { type: 'ADD_SERVER_LOG'; log: string };

// ── Reducer ───────────────────────────────────────────────────────────────────

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'LOGIN': {
      const match = action.teacher.id.match(/ENV(\d+)_GRADE(\d+)/);
      const env = match ? match[1] : '1';
      const grade = match ? match[2] : '1';
      const mockStudents = generateMockStudents(env, grade);
      return { ...state, currentTeacher: action.teacher, students: mockStudents };
    }
    case 'LOGOUT':
      return {
        ...initialState,
        approvedStudents: new Set(),
      };
    case 'SET_PAGE':
      return { ...state, activePage: action.page };
    case 'SET_PRIVACY':
      return { ...state, privacyOn: action.on };
    case 'SET_CHAT_OPEN':
      return { ...state, chatOpen: action.open };
    case 'OPEN_PROFILE':
      return { ...state, profileStudent: action.student, disambigMatches: null };
    case 'CLOSE_PROFILE':
      return { ...state, profileStudent: null };
    case 'OPEN_DISAMBIG':
      return { ...state, disambigMatches: action.matches, chatOpen: false };
    case 'CLOSE_DISAMBIG':
      return { ...state, disambigMatches: null };
    case 'ADD_NOTIFICATION': {
      const updated = [action.notification, ...state.notifications];
      return { ...state, notifications: updated };
    }
    case 'UPDATE_NOTIFICATION': {
      const updated = state.notifications.map(n =>
        n.requestId === action.requestId ? { ...n, ...action.patch } : n,
      );
      return { ...state, notifications: updated };
    }
    case 'CLEAR_NOTIFICATIONS':
      return { ...state, notifications: [] };
    case 'MARK_ALL_READ': {
      const updated = state.notifications.map(n => ({ ...n, unread: false }));
      return { ...state, notifications: updated };
    }
    case 'SET_PENDING_OUTGOING':
      return { ...state, pendingOutgoing: action.pending };
    case 'APPROVE_STUDENT': {
      const next = new Set(state.approvedStudents);
      next.add(action.key);
      return { ...state, approvedStudents: next };
    }
    case 'ADD_SERVER_LOG': {
      const ts = new Date().toLocaleTimeString();
      return { ...state, serverLogs: [`[${ts}] ${action.log}`, ...state.serverLogs] };
    }
  }
}

// ── Context ───────────────────────────────────────────────────────────────────

interface AppContextValue {
  state: AppState;
  dispatch: Dispatch<AppAction>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  const { state, dispatch } = ctx;

  const teacherLogin = useCallback((teacher: TeacherAccount) => {
    dispatch({ type: 'LOGIN', teacher });
  }, [dispatch]);

  const logout = useCallback(() => {
    dispatch({ type: 'LOGOUT' });
  }, [dispatch]);

  const setPage = useCallback((page: PageId) => {
    dispatch({ type: 'SET_PAGE', page });
  }, [dispatch]);

  const setPrivacy = useCallback((on: boolean) => {
    dispatch({ type: 'SET_PRIVACY', on });
  }, [dispatch]);

  const setChatOpen = useCallback((open: boolean) => {
    dispatch({ type: 'SET_CHAT_OPEN', open });
  }, [dispatch]);

  const openProfile = useCallback((student: Student) => {
    dispatch({ type: 'OPEN_PROFILE', student });
  }, [dispatch]);

  const closeProfile = useCallback(() => {
    dispatch({ type: 'CLOSE_PROFILE' });
  }, [dispatch]);

  const openDisambig = useCallback((matches: Student[]) => {
    dispatch({ type: 'OPEN_DISAMBIG', matches });
  }, [dispatch]);

  const closeDisambig = useCallback(() => {
    dispatch({ type: 'CLOSE_DISAMBIG' });
  }, [dispatch]);

  const addNotification = useCallback((n: Notification) => {
    dispatch({ type: 'ADD_NOTIFICATION', notification: n });
  }, [dispatch]);

  const updateNotification = useCallback((requestId: string, patch: Partial<Notification>) => {
    dispatch({ type: 'UPDATE_NOTIFICATION', requestId, patch });
  }, [dispatch]);

  const clearNotifications = useCallback(() => {
    dispatch({ type: 'CLEAR_NOTIFICATIONS' });
  }, [dispatch]);

  const markAllRead = useCallback(() => {
    dispatch({ type: 'MARK_ALL_READ' });
  }, [dispatch]);

  const setPendingOutgoing = useCallback((pending: { id: string; student: Student } | null) => {
    dispatch({ type: 'SET_PENDING_OUTGOING', pending });
  }, [dispatch]);

  const approveStudent = useCallback((key: string) => {
    dispatch({ type: 'APPROVE_STUDENT', key });
  }, [dispatch]);

  const addServerLog = useCallback((log: string) => {
    dispatch({ type: 'ADD_SERVER_LOG', log });
  }, [dispatch]);

  return {
    state,
    dispatch,
    teacherLogin,
    logout,
    setPage,
    setPrivacy,
    setChatOpen,
    openProfile,
    closeProfile,
    openDisambig,
    closeDisambig,
    addNotification,
    updateNotification,
    clearNotifications,
    markAllRead,
    setPendingOutgoing,
    approveStudent,
    addServerLog,
  };
}

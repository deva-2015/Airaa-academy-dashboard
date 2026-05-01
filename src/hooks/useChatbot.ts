import { useState, useCallback } from 'react';
import { useApp } from '../contexts/AppContext';
import { students } from '../data/students';
import { parentAccounts } from '../data/parents';
import { calcAvg } from '../utils/student';
import { getAttendanceStatus } from '../utils/attendance';
import type { Student } from '../types';

export interface ChatMessage {
  id: string;
  text: string;
  role: 'user' | 'bot' | 'system';
}

interface ConvState {
  name: string;
  studentClass: string;
  roll: string;
}

const INITIAL_CONV: ConvState = { name: '', studentClass: '', roll: '' };

const WELCOME: ChatMessage = {
  id: 'welcome',
  text: "👋 Hello! I'm Airaa, your AI assistant. I can help you find student information. Just tell me your child's name, class, and roll number (you can share them all at once or one at a time).",
  role: 'bot',
};

const ALL_CLASSES = ['10a','10b','1a','1b','2a','2b','3a','3b','4a','4b','5a','5b','6a','6b','7a','7b','8a','8b','9a','9b'];

function makeId() {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
}

function hasToken(tokens: string[], word: string): boolean {
  return tokens.includes(word.toLowerCase());
}

function tokenize(input: string): string[] {
  return input.toLowerCase().split(/[^a-z]+/).filter(Boolean);
}

interface UseChatbotOptions {
  requestStudentAccess: (student: Student) => { targetParentName: string };
  isApproved: (student: Student) => boolean;
}

export function useChatbot({ requestStudentAccess, isApproved }: UseChatbotOptions) {
  const { state, openProfile, openDisambig, addServerLog, setChatOpen } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [conv, setConv] = useState<ConvState>(INITIAL_CONV);

  const push = useCallback((text: string, role: ChatMessage['role']) => {
    setMessages(prev => [...prev, { id: makeId(), text, role }]);
  }, []);

  const isMyChild = useCallback(
    (s: Student) => {
      const p = state.currentParent;
      if (!p) return false;
      return s.class === p.childClass && s.roll === p.childRoll;
    },
    [state.currentParent],
  );

  const displayStudentInfo = useCallback(
    (student: Student) => {
      setChatOpen(false);
      if (state.currentParent && !isMyChild(student) && !isApproved(student)) {
        const { targetParentName } = requestStudentAccess(student);
        push(`📲 Notification sent to ${targetParentName}. Waiting for approval...`, 'system');
      } else {
        openProfile(student);
      }
    },
    [state.currentParent, isMyChild, isApproved, requestStudentAccess, setChatOpen, openProfile, push],
  );

  const sendMessage = useCallback(
    (input: string) => {
      const text = input.trim();
      if (!text) return;

      push(text, 'user');

      const lower = text.toLowerCase().trim();
      const tokens = tokenize(text);

      // Shortcut: "my child / son / daughter"
      if (
        state.currentParent &&
        /\bmy\b.*\b(child|son|daughter|kid)\b/.test(lower)
      ) {
        const myChild = students.find(
          s =>
            s.class === state.currentParent!.childClass &&
            s.roll === state.currentParent!.childRoll,
        );
        if (myChild) {
          push('🔍 Scanning school server...', 'system');
          setTimeout(() => {
            displayStudentInfo(myChild);
            setConv(INITIAL_CONV);
          }, 1200);
          return;
        }
      }

      // Privacy mode: only allow own child
      if (state.privacyOn && state.currentParent) {
        const p = state.currentParent;
        const myChild = students.find(s => s.class === p.childClass && s.roll === p.childRoll);
        if (myChild) {
          const allowed = [
            ...myChild.name.toLowerCase().split(/\s+/),
            ...p.name.toLowerCase().split(/\s+/),
          ];
          if (!allowed.some(w => hasToken(tokens, w))) {
            push(
              '🔒 Privacy Server is ON. You can only look up your own child. Turn it off in Settings to search all students.',
              'bot',
            );
            return;
          }
        }
      }

      // Step 1: resolve a name
      if (!conv.name) {
        // Match a registered parent name → their child
        const parentMatch = parentAccounts.find(p => {
          const parts = p.name.toLowerCase().split(/\s+/);
          return parts.every(w => hasToken(tokens, w));
        });
        if (parentMatch) {
          const child = students.find(
            s => s.class === parentMatch.childClass && s.roll === parentMatch.childRoll,
          );
          if (child) {
            push('🔍 Scanning school server...', 'system');
            setTimeout(() => {
              displayStudentInfo(child);
              addServerLog(`Query: ${child.name} via parent name "${parentMatch.name}"`);
              setConv(INITIAL_CONV);
            }, 1200);
            return;
          }
        }

        // Full-name match
        const fullMatch = students.find(s => {
          const parts = s.name.toLowerCase().split(/\s+/);
          return parts.every(w => hasToken(tokens, w));
        });
        // First-name match fallback
        const firstMatch = students.find(s =>
          hasToken(tokens, s.name.toLowerCase().split(' ')[0]),
        );
        const matched = fullMatch ?? firstMatch;

        if (matched) {
          const matches = students.filter(
            s => s.name.toLowerCase() === matched.name.toLowerCase(),
          );
          if (matches.length === 1) {
            push('🔍 Scanning school server...', 'system');
            setTimeout(() => {
              displayStudentInfo(matches[0]);
              addServerLog(`Query: ${matches[0].name} - Found (unique)`);
              setConv(INITIAL_CONV);
            }, 1200);
          } else {
            openDisambig(matches);
            setConv(INITIAL_CONV);
          }
        } else {
          push("📋 I couldn't find that name. Could you double-check the spelling?", 'bot');
        }
        return;
      }

      // Step 2: we have a name, need class + roll
      let nextConv = { ...conv };

      if (!nextConv.studentClass) {
        const cls = ALL_CLASSES.find(c => lower.includes(c));
        if (cls) nextConv = { ...nextConv, studentClass: cls.toUpperCase() };
      }
      if (!nextConv.roll) {
        const rollMatch = text.match(/\b(\d{1,3})\b/);
        if (rollMatch) nextConv = { ...nextConv, roll: rollMatch[1] };
      }

      if (nextConv.studentClass && nextConv.roll) {
        push('🔍 Scanning school server...', 'system');
        const snapshot = nextConv;
        setTimeout(() => {
          const student = students.find(
            s =>
              s.name.toLowerCase() === snapshot.name.toLowerCase() &&
              s.class === snapshot.studentClass &&
              s.roll === parseInt(snapshot.roll, 10),
          );
          if (student) {
            displayStudentInfo(student);
            addServerLog(`Query: ${student.name} (${student.class}-${student.roll}) - Found`);
          } else {
            push('❌ No student found with those details. Please check and try again.', 'bot');
          }
          setConv(INITIAL_CONV);
        }, 1200);
      } else if (!nextConv.studentClass) {
        push(
          `📋 Which grade is ${nextConv.name.split(' ')[0]} in? (e.g. 3A, 7B, 10A)`,
          'bot',
        );
        setConv(nextConv);
      } else {
        push('📋 And the roll number?', 'bot');
        setConv(nextConv);
      }
    },
    [conv, state.currentParent, state.privacyOn, displayStudentInfo, openDisambig, addServerLog, push],
  );

  const resetMessages = useCallback(() => {
    setMessages([WELCOME]);
    setConv(INITIAL_CONV);
  }, []);

  return { messages, sendMessage, resetMessages };
}

// Helper used by DisambiguationOverlay to build card info
export function buildDisambigInfo(student: Student) {
  const avg = calcAvg(student);
  const status = getAttendanceStatus(student);
  return { avg, status };
}

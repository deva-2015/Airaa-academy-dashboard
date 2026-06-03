import { useEffect, useRef, useCallback } from 'react';
import { useApp } from '../contexts/AppContext';
import { parentAccounts } from '../data/parents';
import type { Student, Notification, BroadcastMessage } from '../types';

function approvalKey(student: Student): string {
  return `${student.class}-${student.roll}`;
}

function genRequestId(): string {
  return `req-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function findParentOf(student: Student) {
  return (
    parentAccounts.find(
      p => p.childClass === student.class && p.childRoll === student.roll,
    ) ?? null
  );
}

function makeNotification(
  overrides: Partial<Notification> & Pick<Notification, 'type' | 'title' | 'msg' | 'requestId'>,
): Notification {
  return {
    id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    ts: Date.now(),
    unread: true,
    status: 'pending',
    ...overrides,
  };
}

export function useAccessRequest() {
  const {
    state,
    addNotification,
    updateNotification,
    setPendingOutgoing,
    approveStudent,
    openProfile,
    setChatOpen,
  } = useApp();

  const channelRef = useRef<BroadcastChannel | null>(null);
  // Refs so event listeners always see the latest values without stale closures
  const pendingRef = useRef(state.pendingOutgoing);
  const parentRef = useRef(state.currentTeacher);

  useEffect(() => { pendingRef.current = state.pendingOutgoing; }, [state.pendingOutgoing]);
  useEffect(() => { parentRef.current = state.currentTeacher; }, [state.currentTeacher]);

  // Resolve an access request (called locally or from broadcast)
  const resolveAccess = useCallback(
    (requestId: string, student: Student, approved: boolean, targetParentName: string) => {
      const pending = pendingRef.current;
      if (pending && pending.id !== requestId) return;
      setPendingOutgoing(null);

      if (approved) {
        approveStudent(approvalKey(student));
        updateNotification(requestId, { status: 'granted', unread: true });
        setTimeout(() => openProfile(student), 600);
      } else {
        updateNotification(requestId, { status: 'declined', unread: true });
      }
      // Return the parentName so callers can show a message
      return targetParentName;
    },
    [setPendingOutgoing, approveStudent, updateNotification, openProfile],
  );

  // Set up BroadcastChannel once on mount
  useEffect(() => {
    let ch: BroadcastChannel | null = null;
    try {
      ch = new BroadcastChannel('aira-academy');
      channelRef.current = ch;
    } catch {
      channelRef.current = null;
      return;
    }

    ch.addEventListener('message', (e: MessageEvent<BroadcastMessage>) => {
      const msg = e.data;
      const currentTeacher = parentRef.current;

      if (msg.type === 'access-request') {
        if (!currentTeacher || currentTeacher.id !== msg.targetParentId) return;
        const n = makeNotification({
          type: 'incoming',
          requestId: msg.requestId,
          title: `Access request from ${msg.requesterName}`,
          msg: `${msg.requesterName} wants to view ${msg.studentName}'s files (Grade ${msg.studentClass} · Roll #${msg.studentRoll}).`,
        });
        addNotification(n);
      } else if (msg.type === 'access-response') {
        const pending = pendingRef.current;
        if (pending && pending.id === msg.requestId) {
          resolveAccess(msg.requestId, pending.student, msg.approved, msg.targetParentName);
        }
        updateNotification(msg.requestId, {
          status: msg.approved ? 'granted' : 'declined',
        });
      }
    });

    return () => {
      ch?.close();
      channelRef.current = null;
    };
  }, [addNotification, updateNotification, resolveAccess]);

  const broadcast = useCallback((msg: BroadcastMessage) => {
    channelRef.current?.postMessage(msg);
  }, []);

  // Initiate an access request to view another student's profile
  const requestStudentAccess = useCallback(
    (student: Student) => {
      const currentTeacher = parentRef.current;
      const real = findParentOf(student);
      const targetParent = real ?? {
        id: `synthetic-${student.class}-${student.roll}`,
        name: `Parent of ${student.name}`,
        initial: student.name.charAt(0),
        password: '',
        childClass: student.class,
        childRoll: student.roll,
        childName: null,
      };

      const requestId = genRequestId();
      const requesterName = currentTeacher?.name ?? 'A staff member';
      const requesterId = currentTeacher?.id ?? null;

      broadcast({
        type: 'access-request',
        requestId,
        requesterId,
        requesterName,
        targetParentId: targetParent.id,
        studentClass: student.class,
        studentRoll: student.roll,
        studentName: student.name,
      });

      setPendingOutgoing({ id: requestId, student });

      // Show local phone notification (single-tab demo / fallback)
      // We expose this via a custom event so PhoneNotification component can pick it up
      window.dispatchEvent(
        new CustomEvent('aira-access-request', {
          detail: { student, targetParent, requestId, requesterName },
        }),
      );

      addNotification(
        makeNotification({
          type: 'outgoing',
          requestId,
          title: 'Access request sent',
          msg: `Sent to ${targetParent.name} for ${student.name} (Grade ${student.class} · Roll #${student.roll}).`,
        }),
      );

      // Return context so chatbot can show a message
      return { targetParentName: targetParent.name };
    },
    [broadcast, setPendingOutgoing, addNotification],
  );

  // Called when user responds via PhoneNotification or NotificationPanel
  const respondToRequest = useCallback(
    (requestId: string, student: Student, approved: boolean, targetParentName: string) => {
      broadcast({
        type: 'access-response',
        requestId,
        approved,
        targetParentName,
      });
      resolveAccess(requestId, student, approved, targetParentName);
    },
    [broadcast, resolveAccess],
  );

  const isApproved = useCallback(
    (student: Student) => state.approvedStudents.has(approvalKey(student)),
    [state.approvedStudents],
  );

  return {
    requestStudentAccess,
    respondToRequest,
    isApproved,
    setChatOpen,
  };
}

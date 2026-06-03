export type SubjectKey = 'math' | 'science' | 'english' | 'kannada' | 'hindi';

export interface Student {
  name: string;
  class: string;
  roll: number;
  attendance: number;
  math: number;
  science: number;
  english: number;
  kannada: number;
  hindi: number;
  fees: number;
  remarks: string;
  parentName: string;
}

export interface Faculty {
  name: string;
  subject: string;
  classes: string;
  experience: string;
}

export interface ClassRoom {
  name: string;
  strength: number;
  teacher: string;
  room: string;
}

export interface ParentAccount {
  id: string;
  password: string;
  name: string;
  initial: string;
  childClass: string;
  childRoll: number;
  childName: string | null;
}

export type NotificationType = 'outgoing' | 'incoming';
export type NotificationStatus = 'pending' | 'granted' | 'declined';

export interface Notification {
  id: string;
  type: NotificationType;
  status: NotificationStatus;
  requestId: string;
  title: string;
  msg: string;
  ts: number;
  unread: boolean;
}

export interface ConversationState {
  step: 'waiting' | 'got_name' | 'got_class' | 'got_roll';
  name: string;
  studentClass: string;
  roll: string;
}

export type PageId =
  | 'dashboard'
  | 'students'
  | 'classes'
  | 'timetable'
  | 'results'
  | 'attendance'
  | 'assignments'
  | 'sports'
  | 'announcements'
  | 'server'
  | 'settings';

export interface RemarkTierData {
  strengths: string[];
  improve: string[];
  closing: string;
}

export interface SubjectRemarks {
  high: RemarkTierData;
  mid: RemarkTierData;
  low: RemarkTierData;
}

export interface SubjectTeacher {
  name: string;
  alt: string;
  classes: string[];
  subject: string;
}

export interface TimetablePeriod {
  label: string;
}

export interface TimetableData {
  periods: TimetablePeriod[];
  schedule: Record<string, string[][]>;
}

export interface DuplicatePair {
  name: string;
  a: { class: string; roll: number };
  b: { class: string; roll: number };
}

export interface AccessRequestMessage {
  type: 'access-request';
  requestId: string;
  requesterId: string | null;
  requesterName: string;
  targetParentId: string;
  studentClass: string;
  studentRoll: number;
  studentName: string;
}

export interface AccessResponseMessage {
  type: 'access-response';
  requestId: string;
  approved: boolean;
  targetParentName: string;
}

export type BroadcastMessage = AccessRequestMessage | AccessResponseMessage;

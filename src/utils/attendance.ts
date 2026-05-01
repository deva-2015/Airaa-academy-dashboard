import type { Student } from '../types';

const ATTENDANCE_STATUSES = ['Present', 'Present', 'Present', 'Present', 'Absent', 'Present', 'Present', 'Late'] as const;
type AttendanceStatus = typeof ATTENDANCE_STATUSES[number];

export function getAttendanceStatus(student: Student): AttendanceStatus {
  const hash = student.name.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return ATTENDANCE_STATUSES[hash % ATTENDANCE_STATUSES.length];
}

export function getAttendanceColor(status: string): string {
  if (status === 'Present') return '#51cf66';
  if (status === 'Late') return '#ffd43b';
  return '#ff6b6b';
}

import type { Student, ParentAccount } from '../types';
import { students as allStudents } from '../data/students';

export function calcAvg(student: Student): number {
  return Math.round((student.math + student.science + student.english + student.kannada + student.hindi) / 5);
}

export function calcTotal(student: Student): number {
  return student.math + student.science + student.english + student.kannada + student.hindi;
}

export function isMyChild(student: Student, currentParent: ParentAccount | null): boolean {
  if (!currentParent) return false;
  const child = getMyChild(currentParent);
  return (
    child !== null &&
    child.name === student.name &&
    child.class === student.class &&
    child.roll === student.roll
  );
}

export function getMyChild(currentParent: ParentAccount | null, studentList: Student[] = allStudents): Student | null {
  if (!currentParent) return null;
  return studentList.find(s => s.class === currentParent.childClass && s.roll === currentParent.childRoll) ?? null;
}

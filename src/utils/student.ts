import type { Student } from '../types';
import type { TeacherAccount } from '../data/teachers';

export function calcAvg(student: Student): number {
  return Math.round((student.math + student.science + student.english + student.kannada + student.hindi) / 5);
}

export function calcTotal(student: Student): number {
  return student.math + student.science + student.english + student.kannada + student.hindi;
}

export function isMyStudent(student: Student, currentTeacher: TeacherAccount | null): boolean {
  if (!currentTeacher) return false;
  return currentTeacher.classes.includes(student.class);
}

export function getMyStudents(currentTeacher: TeacherAccount | null, studentList: Student[]): Student[] {
  if (!currentTeacher) return [];
  return studentList.filter(s => currentTeacher.classes.includes(s.class));
}

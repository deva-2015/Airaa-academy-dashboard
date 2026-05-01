interface GradeResult {
  grade: string;
  color: string;
}

export function getGrade(avg: number): GradeResult {
  if (avg >= 90) return { grade: 'A+', color: '#51cf66' };
  if (avg >= 80) return { grade: 'A',  color: '#69db7c' };
  if (avg >= 70) return { grade: 'B+', color: '#ffd43b' };
  if (avg >= 60) return { grade: 'B',  color: '#ffa94d' };
  if (avg >= 50) return { grade: 'C',  color: '#ff922b' };
  return { grade: 'F', color: '#ff6b6b' };
}

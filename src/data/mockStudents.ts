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

export function generateMockStudents(environment: string, grade: string): Student[] {
  const gradeNum = parseInt(grade) || 1;
  const envNum = parseInt(environment.replace('ENV', '')) || 1;

  const classLetters = ['A', 'B'];
  const firstNames = [
    'Aarav', 'Anaya', 'Arjun', 'Aisha', 'Akshay',
    'Rohan', 'Ramesh', 'Ravi', 'Radhika', 'Richa',
    'Priya', 'Prem', 'Pooja', 'Pranav', 'Pihu',
    'Karan', 'Krishna', 'Kavya', 'Kriti', 'Khushi',
    'Vikram', 'Vicky', 'Varun', 'Vedika', 'Vanya'
  ];
  const lastNames = ['Kumar', 'Sharma', 'Patel', 'Singh', 'Reddy', 'Nair', 'Gupta', 'Desai', 'Menon', 'Ali'];
  const parentNames = ['Mr. Kumar', 'Mrs. Sharma', 'Mr. Patel', 'Mrs. Singh', 'Mr. Reddy'];

  const students: Student[] = [];
  let rollNum = 1;

  for (const classLetter of classLetters) {
    for (let i = 0; i < 25; i++) {
      const firstName = firstNames[(gradeNum + envNum + i) % firstNames.length];
      const lastName = lastNames[(envNum + i) % lastNames.length];
      const parentName = parentNames[(i) % parentNames.length];

      students.push({
        name: `${firstName} ${lastName}`,
        class: `env${envNum}${classLetter}`,
        roll: rollNum,
        attendance: Math.floor(Math.random() * 25) + 75,
        math: Math.floor(Math.random() * 30) + 70,
        science: Math.floor(Math.random() * 30) + 70,
        english: Math.floor(Math.random() * 30) + 65,
        kannada: Math.floor(Math.random() * 30) + 70,
        hindi: Math.floor(Math.random() * 30) + 70,
        fees: Math.random() > 0.8 ? 5000 : 0,
        remarks: 'Good progress',
        parentName,
      });
      rollNum++;
    }
  }

  return students;
}

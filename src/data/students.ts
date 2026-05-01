import type { Student, DuplicatePair } from '../types';

const firstNames: string[] = [
  'Aarav','Abhinav','Aditya','Akira','Aisha','Akshay','Amar','Amit','Amrita','Ananya',
  'Aneesh','Anish','Anjali','Anmol','Anuj','Anurag','Anushka','Arjun','Arnav','Aryan',
  'Ashish','Asha','Ashwin','Atharv','Avani','Ayaan','Ayesha','Ayush','Bhavna','Bhuvan',
  'Chaitanya','Chirag','Daksh','Darshan','Deepak','Deepa','Devika','Dhruv','Disha','Divya',
  'Dominic','Drishti','Esha','Fatima','Farah','Farhan','Faisal','Gaurav','Gauri','Harsh',
  'Isha','Ishaan','Jatin','Kabir','Kavya','Kiara','Krish','Kunal','Lakshmi','Manav',
  'Meera','Mihir','Mira','Mohit','Myra','Naina','Neil','Neha','Nikhil','Nisha',
  'Omkar','Parth','Pooja','Priya','Rahul','Raj','Riya','Rohan','Rohit','Ruhi',
  'Sahil','Sakshi','Samar','Sara','Sarthak','Shiv','Shruti','Sneha','Sonal','Tanvi',
  'Tara','Uday','Uma','Varun','Vidya','Vikram','Vinay','Yash','Zara','Zoya',
];

const lastNames: string[] = [
  'Sharma','Singh','Gupta','Verma','Patel','Nair','Iyer','Rao','Reddy','Chopra',
  'Khan','Ahmed','Ali','Malik','Ansari','Kumar','Pandey','Mishra','Tiwari','Agarwal',
  'Jain','Bhat','Naidu','Menon','Pillai','Desai','Kapoor','Malhotra','Joshi','Das',
  'Banerjee','Mukherjee','Ghosh','Mitra','Sinha','Dutta','Bose','Roy','Mehta','Shah',
  "Fernandes","Pereira","D'Souza","Gomes","Rodrigues","Xavier","Saxena","Dwivedi","Tripathi","Upadhyay",
];

const remarksPool: string[] = [
  'An exceptional student who consistently delivers outstanding work across all subjects. Demonstrates strong analytical thinking, takes initiative in class discussions, and is a positive role model for peers. Highly recommended for the school merit program.',
  'A dedicated and hardworking student who puts in consistent effort every day. Performs well in written assessments and shows genuine curiosity during lessons. With continued focus, has the potential to excel further in the coming term.',
  'A well-mannered student who maintains a steady pace of learning. Participates actively in group activities and shows good teamwork. Would benefit from spending additional time on Mathematics and Science to strengthen overall scores.',
  'Shows real potential and a willingness to learn, but needs to improve consistency in completing assignments on time. Encouraged to seek help during doubt sessions. With proper guidance and self-discipline, improvement is very achievable.',
  'An extremely diligent student who never misses an opportunity to learn. Regularly submits work ahead of deadlines, asks thoughtful questions, and helps classmates when needed. A pleasure to have in class.',
  'A respectful and well-behaved student who maintains good conduct at all times. Performs consistently across subjects and contributes positively to classroom culture. Slight improvement needed in oral participation during group discussions.',
  'Works well within teams and adapts quickly to new topics. Shows cooperative behavior during labs and project work. Needs to develop stronger independent study habits to improve individual test scores.',
  'An attentive and focused student who rarely misses any detail in class. Scores are reflective of strong listening skills and careful note-taking. Encouraged to take on leadership roles in upcoming school activities.',
  'Actively participates in classroom discussions and brings fresh perspectives to topics. Scores are improving steadily each term. Teachers have noted growing confidence and a strong desire to perform better.',
  'Demonstrates clear potential and a bright mind. Has shown improvement compared to the previous term and is on the right track. Encouraged to maintain regular revision habits and participate more in extracurricular learning.',
];

export const CLASS_NAMES: string[] = [
  '1A','1B','2A','2B','3A','3B','4A','4B','5A','5B',
  '6A','6B','7A','7B','8A','8B','9A','9B','10A','10B',
];

export const duplicatePairs: DuplicatePair[] = [
  { name: 'Arjun Sharma',  a: { class: '2A',  roll: 4  }, b: { class: '7B',  roll: 11 } },
  { name: 'Priya Reddy',   a: { class: '1B',  roll: 8  }, b: { class: '9A',  roll: 3  } },
  { name: 'Rohan Patel',   a: { class: '3A',  roll: 15 }, b: { class: '8A',  roll: 7  } },
  { name: 'Ananya Singh',  a: { class: '4B',  roll: 2  }, b: { class: '6B',  roll: 18 } },
  { name: 'Rahul Kumar',   a: { class: '5A',  roll: 9  }, b: { class: '10B', roll: 5  } },
  { name: 'Riya Gupta',    a: { class: '1A',  roll: 12 }, b: { class: '7A',  roll: 16 } },
  { name: 'Kabir Nair',    a: { class: '2B',  roll: 6  }, b: { class: '9B',  roll: 14 } },
  { name: 'Meera Iyer',    a: { class: '3B',  roll: 19 }, b: { class: '8B',  roll: 1  } },
  { name: 'Yash Mehta',    a: { class: '4A',  roll: 7  }, b: { class: '10A', roll: 13 } },
  { name: 'Zara Khan',     a: { class: '5B',  roll: 3  }, b: { class: '6A',  roll: 17 } },
  { name: 'Dhruv Verma',   a: { class: '1B',  roll: 14 }, b: { class: '9B',  roll: 6  } },
  { name: 'Isha Pillai',   a: { class: '2A',  roll: 11 }, b: { class: '8B',  roll: 17 } },
  { name: 'Sarthak Das',   a: { class: '3A',  roll: 8  }, b: { class: '10B', roll: 15 } },
  { name: 'Kavya Rao',     a: { class: '4B',  roll: 13 }, b: { class: '6B',  roll: 5  } },
  { name: 'Vikram Joshi',  a: { class: '5A',  roll: 16 }, b: { class: '10A', roll: 2  } },
];

export function generateStudents(): Student[] {
  const result: Student[] = [];
  let idx = 0;
  for (const className of CLASS_NAMES) {
    for (let roll = 1; roll <= 20; roll++) {
      const firstName = firstNames[(idx * 7 + 13) % firstNames.length];
      const lastName  = lastNames[(idx * 11 + 5) % lastNames.length];
      const attendance = ((idx * 13) % 22) + 75;
      const math    = ((idx * 17) % 40) + 55;
      const science = ((idx * 19) % 40) + 55;
      const english = ((idx * 23) % 40) + 55;
      const kannada = ((idx * 29) % 40) + 55;
      const hindi   = ((idx * 31) % 40) + 55;
      const fees    = (idx % 5 === 0) ? (((idx % 3) + 1) * 75000) : 0;
      const remarks = remarksPool[idx % remarksPool.length];
      result.push({ name: `${firstName} ${lastName}`, class: className, roll, attendance, math, science, english, kannada, hindi, fees, remarks });
      idx++;
    }
  }
  return result;
}

export function injectDuplicateNames(list: Student[]): Student[] {
  for (const pair of duplicatePairs) {
    const sa = list.find(s => s.class === pair.a.class && s.roll === pair.a.roll);
    const sb = list.find(s => s.class === pair.b.class && s.roll === pair.b.roll);
    if (sa) sa.name = pair.name;
    if (sb) sb.name = pair.name;
  }
  return list;
}

export const students: Student[] = injectDuplicateNames(generateStudents());

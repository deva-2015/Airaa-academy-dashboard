import type { ClassRoom } from '../types';

export const CLASS_NAMES: string[] = [
  '1A','1B','2A','2B','3A','3B','4A','4B','5A','5B',
  '6A','6B','7A','7B','8A','8B','9A','9B','10A','10B',
];

export const classes: ClassRoom[] = [
  { name: '1A',  strength: 20, teacher: 'Ms. Sunita Verma',   room: 'G01' },
  { name: '1B',  strength: 20, teacher: 'Ms. Rekha Joshi',    room: 'G02' },
  { name: '2A',  strength: 20, teacher: 'Ms. Nirmala Pillai', room: 'G03' },
  { name: '2B',  strength: 20, teacher: 'Ms. Geetha Rao',     room: 'G04' },
  { name: '3A',  strength: 20, teacher: 'Mr. Prakash Nair',   room: 'G05' },
  { name: '3B',  strength: 20, teacher: 'Ms. Usha Menon',     room: 'G06' },
  { name: '4A',  strength: 20, teacher: 'Ms. Lakshmi Bhat',   room: '001' },
  { name: '4B',  strength: 20, teacher: 'Mr. Sanjay Das',     room: '002' },
  { name: '5A',  strength: 20, teacher: 'Ms. Pooja Saxena',   room: '003' },
  { name: '5B',  strength: 20, teacher: 'Mr. Deepak Mishra',  room: '004' },
  { name: '6A',  strength: 20, teacher: 'Dr. Ramesh Kumar',   room: '101' },
  { name: '6B',  strength: 20, teacher: 'Mr. Vikas Patel',    room: '102' },
  { name: '7A',  strength: 20, teacher: 'Ms. Anjali Reddy',   room: '103' },
  { name: '7B',  strength: 20, teacher: 'Mr. Arjun Singh',    room: '104' },
  { name: '8A',  strength: 20, teacher: 'Ms. Divya Gupta',    room: '105' },
  { name: '8B',  strength: 20, teacher: 'Ms. Sneha Iyer',     room: '106' },
  { name: '9A',  strength: 20, teacher: 'Ms. Priya Singh',    room: '201' },
  { name: '9B',  strength: 20, teacher: 'Mr. Ashish Verma',   room: '202' },
  { name: '10A', strength: 20, teacher: 'Ms. Kavya Nair',     room: '203' },
  { name: '10B', strength: 20, teacher: 'Ms. Meera Chopra',   room: '204' },
];

export const CLASS_TEACHER_MAP: Record<string, string> = {
  '1A':  'Ms. Sunita Verma',
  '1B':  'Ms. Rekha Joshi',
  '2A':  'Ms. Nirmala Pillai',
  '2B':  'Ms. Geetha Rao',
  '3A':  'Mr. Prakash Nair',
  '3B':  'Ms. Usha Menon',
  '4A':  'Ms. Lakshmi Bhat',
  '4B':  'Mr. Sanjay Das',
  '5A':  'Ms. Pooja Saxena',
  '5B':  'Mr. Deepak Mishra',
  '6A':  'Dr. Ramesh Kumar',
  '6B':  'Mr. Vikas Patel',
  '7A':  'Ms. Anjali Reddy',
  '7B':  'Mr. Arjun Singh',
  '8A':  'Ms. Divya Gupta',
  '8B':  'Ms. Sneha Iyer',
  '9A':  'Ms. Priya Singh',
  '9B':  'Mr. Ashish Verma',
  '10A': 'Ms. Kavya Nair',
  '10B': 'Ms. Meera Chopra',
};

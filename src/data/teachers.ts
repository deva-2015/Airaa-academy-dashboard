export interface TeacherAccount {
  id: string;
  fingerprint: string;
  name: string;
  initial: string;
  subject: string;
  classes: string[];
}

const FACILITATOR_SEEDS: TeacherAccount[] = [
  { id: 'E1G5', fingerprint: 'fp_env1_g5', name: 'Rajesh Kumar', initial: 'R', subject: 'Math', classes: ['env1A', 'env1B'] },
  { id: 'E2G1', fingerprint: 'fp_env2_g1', name: 'Sunita Patel', initial: 'S', subject: 'Science', classes: ['env2A', 'env2B'] },
  { id: 'E3G2', fingerprint: 'fp_env3_g2', name: 'Priya Sharma', initial: 'P', subject: 'English', classes: ['env3A', 'env3B'] },
  { id: 'E1G3', fingerprint: 'fp_env1_g3', name: 'Arjun Singh', initial: 'A', subject: 'Hindi', classes: ['env1A', 'env1B'] },
  { id: 'E2G4', fingerprint: 'fp_env2_g4', name: 'Deepa Nair', initial: 'D', subject: 'Kannada', classes: ['env2A', 'env2B'] },
  { id: 'E3G5', fingerprint: 'fp_env3_g5', name: 'Vikram Reddy', initial: 'V', subject: 'Math', classes: ['env3A', 'env3B'] },
  { id: 'E1G6', fingerprint: 'fp_env1_g6', name: 'Kavya Desai', initial: 'K', subject: 'Science', classes: ['env1A', 'env1B'] },
  { id: 'E2G7', fingerprint: 'fp_env2_g7', name: 'Sanjay Menon', initial: 'S', subject: 'English', classes: ['env2A', 'env2B'] },
  { id: 'E3G8', fingerprint: 'fp_env3_g8', name: 'Neha Gupta', initial: 'N', subject: 'History', classes: ['env3A', 'env3B'] },
  { id: 'E1G9', fingerprint: 'fp_env1_g9', name: 'Anand Kumar', initial: 'A', subject: 'Geography', classes: ['env1A', 'env1B'] },
];

export const teacherAccounts = FACILITATOR_SEEDS;

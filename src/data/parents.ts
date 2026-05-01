import type { ParentAccount } from '../types';
import { students } from './students';

interface NamedParentSeed {
  name: string;
  initial: string;
  childName: string;
}

const NAMED_PARENT_SEEDS: NamedParentSeed[] = [
  { name: 'Rajesh Kumar',  initial: 'R', childName: 'Aarav Kumar'   },
  { name: 'Sunita Patel',  initial: 'S', childName: 'Diya Patel'    },
  { name: 'Mohammed Ali',  initial: 'M', childName: 'Ayaan Ali'     },
  { name: 'Meena Reddy',   initial: 'M', childName: 'Aanya Reddy'   },
  { name: "David D'Souza", initial: 'D', childName: "Ethan D'Souza" },
];

export const NAMED_PARENTS = NAMED_PARENT_SEEDS;

const PARENT_CLASSES: string[] = [
  '1A','1B','2A','2B','3A','3B','4A','4B','5A','5B',
  '6A','6B','7A','7B','8A','8B','9A','9B','10A','10B',
];

export const parentAccounts: ParentAccount[] = (() => {
  const accounts: ParentAccount[] = [];
  let idx = 0;
  for (const className of PARENT_CLASSES) {
    for (let roll = 1; roll <= 20; roll++) {
      idx++;
      const padded = String(idx).padStart(3, '0');
      const named = NAMED_PARENT_SEEDS[idx - 1] as NamedParentSeed | undefined;
      accounts.push({
        id: `AIRA-PAR-${padded}`,
        password: `Parent@${padded}`,
        name: named ? named.name : `Parent ${padded}`,
        initial: named ? named.initial : 'P',
        childClass: className,
        childRoll: roll,
        childName: named ? named.childName : null,
      });
    }
  }
  return accounts;
})();

// Inject named-parent children into the students array
parentAccounts.forEach(p => {
  if (!p.childName) return;
  const child = students.find(s => s.class === p.childClass && s.roll === p.childRoll);
  if (child) child.name = p.childName;
});

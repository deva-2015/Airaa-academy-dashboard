import type { SubjectKey, SubjectRemarks, SubjectTeacher } from '../types';

export const subjectRemarksPool: Record<SubjectKey, SubjectRemarks> = {
  math: {
    high: {
      strengths: [
        'Demonstrates a thorough understanding of all core mathematical concepts covered this term.',
        'Exceptional ability to solve multi-step problems with accuracy and clear working.',
        'Shows confidence in applying formulas to both familiar and unfamiliar problem types.',
      ],
      improve: [
        'Can further challenge themselves by attempting competitive mathematics problems.',
        'Exploring topics such as number theory and advanced geometry will help prepare for higher classes.',
      ],
      closing: 'An outstanding performer in Mathematics. Keep up this excellent pace and continue exploring beyond the syllabus.',
    },
    mid: {
      strengths: [
        'Has a good command over basic arithmetic, fractions, and standard algebraic expressions.',
        'Consistently attempts all problems and shows clear working in solutions.',
        'Performs well in unit tests and shows steady improvement each term.',
      ],
      improve: [
        'Speed during timed assessments needs work — daily practice of 10–15 problems is strongly recommended.',
        'Algebraic identities and word problems should be revised more carefully before exams.',
      ],
      closing: 'A dependable student in Mathematics. With a bit more focus on weak areas, scores can improve significantly next term.',
    },
    low: {
      strengths: [
        'Shows a genuine willingness to learn and asks relevant questions during class.',
        'Basic arithmetic operations are on track and show no conceptual gaps.',
      ],
      improve: [
        'Needs to spend more time understanding formulas before attempting application-based problems.',
        'Regular attendance at doubt-clearing sessions is highly recommended.',
        'A structured daily revision routine of at least 20 minutes will make a noticeable difference.',
      ],
      closing: 'With the right effort and guidance, improvement in Mathematics is very achievable. Do not hesitate to reach out to the teacher for extra support.',
    },
  },
  science: {
    high: {
      strengths: [
        'Exceptionally curious student who goes beyond textbook content to explore scientific concepts.',
        'Lab work is precise and methodical — consistently produces accurate results.',
        'Strong understanding of both Physics and Biology components of the curriculum.',
      ],
      improve: [
        'Could invest more time in the Chemistry section, which is slightly behind the rest.',
        'Attempting science Olympiad problems would be an excellent challenge at this level.',
      ],
      closing: 'A natural scientist with great instincts. Very proud of the progress made this term.',
    },
    mid: {
      strengths: [
        'Solid grasp of fundamental concepts in Physics and Life Sciences.',
        'Lab reports are neat, well-structured, and submitted on time.',
        'Active participation during experiments demonstrates genuine interest in the subject.',
      ],
      improve: [
        'Needs to strengthen understanding of chemical equations and balancing reactions.',
        'Diagram labelling in Biology answers requires more precision during exams.',
      ],
      closing: 'A promising Science student. Regular reading of NCERT examples and attempting past papers will help boost confidence before exams.',
    },
    low: {
      strengths: [
        'Shows effort in completing lab activities and maintaining the science notebook.',
        'Has shown improvement in understanding physical phenomena compared to last term.',
      ],
      improve: [
        'Core concepts in Chemistry and Physics need to be revisited using diagrams and examples.',
        'Should spend at least 30 minutes per day on Science revision, focusing on definitions and formulas.',
        'Participation in class discussions needs to improve — sharing answers aloud builds confidence.',
      ],
      closing: 'Science requires consistent effort and curiosity. I encourage this student to approach the subject with more confidence and regularity.',
    },
  },
  english: {
    high: {
      strengths: [
        'Writes with clarity, structure, and a strong command of vocabulary.',
        'Reading comprehension scores are among the highest in class — answers are insightful and well-articulated.',
        'Grammar usage in both formal and creative writing is consistently accurate.',
      ],
      improve: [
        'Could explore more complex literary devices such as allegory and irony in creative writing assignments.',
        'Public speaking and debate participation would further strengthen communication skills.',
      ],
      closing: 'A truly gifted communicator. English is clearly a strength, and it shows in every piece of written work submitted.',
    },
    mid: {
      strengths: [
        'Good understanding of grammar rules and applies them correctly in most writing tasks.',
        'Reading comprehension is on track — main ideas and supporting details are identified well.',
        'Essay writing has improved significantly — ideas are more organised than last term.',
      ],
      improve: [
        'Vocabulary range needs to be expanded — reading one chapter of an English novel per week is recommended.',
        'Spelling errors in long-form writing should be reduced through regular practice.',
      ],
      closing: 'Doing well in English overall. A little more daily reading and writing practice will take this student to the next level.',
    },
    low: {
      strengths: [
        'Shows a basic understanding of sentence construction and grammar fundamentals.',
        'Attempts all comprehension questions, which shows a positive attitude towards the subject.',
      ],
      improve: [
        'Needs to improve sentence formation — avoid very short, incomplete sentences in essay writing.',
        'Reading at least one English passage per day will help with both comprehension and vocabulary.',
        'Common grammar errors (tense consistency, article usage) should be addressed through focused exercises.',
      ],
      closing: 'English improves with daily habit. I encourage this student to read more and write regularly — even a short journal entry each day will help.',
    },
  },
  kannada: {
    high: {
      strengths: [
        'Exceptional command over Kannada grammar, literature, and written expression.',
        'Poetry recitation and comprehension answers reflect a deep love for the language and culture.',
        'Essay writing is creative, well-structured, and uses a rich vocabulary effortlessly.',
      ],
      improve: [
        'Could explore classical Kannada literature such as works by Kuvempu or D.V. Gundappa for deeper appreciation.',
        'Participating in Kannada elocution or debate competitions would be a wonderful next step.',
      ],
      closing: 'A truly gifted Kannada student — a pride of the class. The passion for the language is evident in every piece of work submitted.',
    },
    mid: {
      strengths: [
        'Good spoken Kannada and a sound grasp of core grammatical rules.',
        'Performs consistently in comprehension and letter-writing sections.',
        'Shows improvement in Vyakarana exercises compared to last term.',
      ],
      improve: [
        'Gunitha akshara and ottakshara usage in written work needs more careful attention.',
        'Essay answers should be expanded — aim for at least 10 lines with varied sentence structures.',
      ],
      closing: 'A solid foundation in Kannada is in place. Daily reading of a Kannada passage or short story will strengthen both vocabulary and writing further.',
    },
    low: {
      strengths: [
        'Basic reading ability is intact — can read simple Kannada passages with guidance.',
        'Shows genuine effort in completing Kannada homework despite finding it challenging.',
      ],
      improve: [
        'Writing practice is essential — focus on correct formation of ottakshara and compound letters daily.',
        'Memorising common Kannada words and phrases will boost both reading and writing confidence.',
        'Reading a short Kannada passage aloud every day at home will improve fluency significantly.',
      ],
      closing: 'Kannada is our mother tongue and becomes natural with regular practice. I encourage this student to embrace the language with more confidence and daily effort.',
    },
  },
  hindi: {
    high: {
      strengths: [
        'Fluent command of Hindi grammar — sentence construction and essay writing are excellent.',
        'Poetry recitation and comprehension show a deep appreciation for the language.',
        'Scores in all sections — reading, writing, and grammar — are consistently high.',
      ],
      improve: [
        'Exposure to more classical Hindi literature will enrich vocabulary and cultural understanding.',
        'Could attempt writing short stories or poems as a creative extension exercise.',
      ],
      closing: 'One of the finest Hindi students in the class. The command over the language is commendable and should be nurtured further.',
    },
    mid: {
      strengths: [
        'Good spoken Hindi and a reasonable grasp of grammatical rules.',
        'Performance in comprehension and letter-writing sections is satisfactory.',
        'Shows improvement in Vyakaran (grammar) exercises compared to last term.',
      ],
      improve: [
        'Matras and spelling accuracy in written work need more attention — practice writing words carefully.',
        'Essay answers should be expanded with more supporting ideas and varied sentence structures.',
      ],
      closing: 'A good foundation in Hindi is already in place. Regular reading of Hindi newspapers or short stories will strengthen the language further.',
    },
    low: {
      strengths: [
        'Basic reading ability is intact — can read and understand simple Hindi passages.',
        'Makes a genuine effort to complete Hindi assignments despite finding the subject challenging.',
      ],
      improve: [
        'Writing in Hindi needs daily practice — focus on correct use of matras and conjunct consonants.',
        'Grammar rules such as karak, sandhi, and samas should be revised using worked examples.',
        'Reading a short Hindi paragraph aloud every day will greatly improve fluency and confidence.',
      ],
      closing: 'Hindi is a beautiful language and becomes easier with regular practice. I am confident this student can improve significantly with consistent daily effort.',
    },
  },
};

export const remarksPool: string[] = [
  'An exceptional student who consistently delivers outstanding work across all subjects.',
  'A dedicated and hardworking student who puts in consistent effort every day.',
  'A well-mannered student who maintains a steady pace of learning.',
  'Shows real potential and a willingness to learn, but needs to improve consistency.',
  'An extremely diligent student who never misses an opportunity to learn.',
  'A respectful and well-behaved student who maintains good conduct at all times.',
  'Works well within teams and adapts quickly to new topics.',
  'An attentive and focused student who rarely misses any detail in class.',
  'Actively participates in classroom discussions and brings fresh perspectives to topics.',
  'Demonstrates clear potential and a bright mind.',
];

export const subjectTeachers: Record<SubjectKey, SubjectTeacher> = {
  math:    { name: 'Dr. Ramesh Kumar',  alt: 'Ms. Kavya Nair',   classes: ['6A','6B','7A','7B','8A','8B'], subject: 'Mathematics' },
  science: { name: 'Mr. Ashish Verma',  alt: 'Mr. Rohan Desai',  classes: ['6A','6B','7A','7B','8A','8B'], subject: 'Science'     },
  english: { name: 'Ms. Priya Singh',   alt: 'Ms. Meera Chopra', classes: ['6A','6B','7A','7B','8A','8B'], subject: 'English'     },
  kannada: { name: 'Ms. Anjali Reddy',  alt: 'Ms. Anjali Reddy', classes: [],                              subject: 'Kannada'     },
  hindi:   { name: 'Mr. Vikas Patel',   alt: 'Mr. Vikas Patel',  classes: [],                              subject: 'Hindi'       },
};

export function getRemarkTier(score: number): 'high' | 'mid' | 'low' {
  if (score >= 80) return 'high';
  if (score >= 60) return 'mid';
  return 'low';
}

export function getSubjectTeacher(subj: SubjectKey, cls: string): string {
  const t = subjectTeachers[subj];
  return t.classes.includes(cls) ? t.name : t.alt;
}

import type { CbseBoard, CbseSubjectKey } from '../cbse/types';
import { GATE_EXTRA_SECTIONS } from './guidance';
import { GATE_COMMON_FAQS, GATE_EXAM, GATE_PATTERN_HIGHLIGHTS, GATE_PATTERN_SOURCE, GATE_ROADMAP, GATE_SESSION, gatePattern } from './shared';

// Editorial content for the GATE Computer Science & IT (CS) landing. Subjects and chapters
// come from the curriculum (scripts/seed/data/gate-cse-subjects.ts); this file only adds
// wording, the order to show them in, and an icon per subject.

const KEY_BY_SLUG: Record<string, CbseSubjectKey> = {
  'engineering-mathematics': 'engineering-maths',
  'discrete-mathematics': 'discrete-maths',
  'digital-logic': 'digital-logic',
  'computer-organization-and-architecture': 'architecture',
  'programming-and-data-structures': 'programming',
  algorithms: 'algorithms',
  'theory-of-computation': 'theory-of-computation',
  'compiler-design': 'compilers',
  'operating-system': 'operating-systems',
  databases: 'databases',
  'computer-networks': 'networks',
};

export const GATE_CSE: CbseBoard = {
  examSlug: 'gate-cse',
  label: 'GATE CSE',
  shortLabel: 'GATE CSE',
  eyebrow: 'GATE · CS & IT',
  session: GATE_SESSION,
  sessionLabel: `GATE ${GATE_SESSION}`,
  copy: {
    examNoun: 'GATE exam',
    heroTitle: `GATE ${GATE_SESSION} CSE`,
    testStyle: 'GATE-pattern',
    patternLabel: 'Exam pattern',
    questionNoun: 'questions',
    syllabusNote:
      'Subjects follow the official GATE Computer Science & IT (CS) syllabus; Discrete Mathematics is examined as part of Engineering Mathematics. Every paper also has a 15-mark General Aptitude section. Check the GATE 2027 brochure for any changes.',
    noticesEmpty: 'GATE 2027 dates, application deadlines, admit cards, answer keys and results will appear here as soon as they are announced.',
    papersBlurb: 'Official GATE CS question papers with answer keys, year by year.',
    ctaLine: 'Pick the subject you find hardest and solve ten questions. Steady daily practice is what moves a GATE rank.',
  },
  boardExam: GATE_EXAM,
  coreSubjects: 'Algorithms, Operating Systems, Databases, Computer Networks, Theory of Computation and Engineering Mathematics',
  heroDescription:
    'The GATE Computer Science & IT syllabus subject by subject, with practice questions, notes, mind maps and mock tests for Algorithms, Data Structures, Operating Systems, DBMS, Computer Networks, TOC, Compiler Design, COA, Digital Logic and Engineering Maths.',
  keyFacts: [
    { label: 'GATE 2027', value: 'First half of February 2027 (expected)' },
    { label: 'Paper', value: '3 hours · 65 questions · 100 marks' },
    { label: 'Negative marking', value: 'MCQs only: −1/3 or −2/3 per wrong answer' },
    { label: 'Score validity', value: '3 years from the result' },
  ],
  patternIntro:
    'GATE CS is one 3-hour, computer-based paper of 65 questions for 100 marks: 15 marks of General Aptitude and 85 marks of Engineering Mathematics and core computer science.',
  examPattern: gatePattern('Engineering Maths + Computer Science'),
  patternHighlights: GATE_PATTERN_HIGHLIGHTS,
  patternSource: GATE_PATTERN_SOURCE,
  roadmap: GATE_ROADMAP,
  faqs: [
    {
      question: 'What is the GATE CSE exam pattern?',
      answer:
        'One 3-hour computer-based paper with 65 questions worth 100 marks. General Aptitude has 10 questions for 15 marks; the remaining 55 questions (85 marks) cover Engineering Mathematics and core subjects such as Algorithms, Operating Systems, Databases, Computer Networks and Theory of Computation. Questions are MCQ, MSQ or numerical answer type.',
    },
    {
      question: 'Which subjects are in the GATE CSE syllabus?',
      answer:
        'Engineering Mathematics (including Discrete Mathematics), Digital Logic, Computer Organization and Architecture, Programming and Data Structures, Algorithms, Theory of Computation, Compiler Design, Operating Systems, Databases and Computer Networks — plus General Aptitude, which is common to every paper.',
    },
    {
      question: 'What can I do with a GATE CSE score?',
      answer:
        'GATE scores are used for M.Tech, ME and MS admissions at IITs, NITs, IIITs and other institutes (through COAP, CCMT or the institute directly), for many PSU recruitments, and for some research fellowships.',
    },
    ...GATE_COMMON_FAQS,
  ],
  subjectKeyFor: (slug) => KEY_BY_SLUG[slug] ?? null,
  shortSubjectName: (name) => name,
  // Official syllabus order.
  subjectOrder: Object.keys(KEY_BY_SLUG),
  extraSections: GATE_EXTRA_SECTIONS,
  // No previous year questions or papers on the site yet; flip off once they are added.
  hidePyqs: true,
};

import type { CbseBoard, CbseSubjectKey } from '../cbse/types';
import { GATE_EXTRA_SECTIONS } from './guidance';
import { GATE_COMMON_FAQS, GATE_EXAM, GATE_PATTERN_HIGHLIGHTS, GATE_PATTERN_SOURCE, GATE_ROADMAP, GATE_SESSION, gatePattern } from './shared';

// Editorial content for the GATE Electronics & Communication (EC) landing. Subjects and
// chapters come from the curriculum (scripts/seed/data/gate-ece-subjects.ts).

const KEY_BY_SLUG: Record<string, CbseSubjectKey> = {
  'engineering-mathematics': 'engineering-maths',
  'network-theory': 'network-theory',
  'signals-and-systems': 'signals',
  'electronic-devices': 'electronic-devices',
  'analog-circuits': 'analog-circuits',
  'digital-logic': 'digital-logic',
  'control-systems': 'control-systems',
  'communication-systems': 'communication',
  electromagnetics: 'electromagnetics',
};

export const GATE_ECE: CbseBoard = {
  examSlug: 'gate-ece',
  label: 'GATE ECE',
  shortLabel: 'GATE ECE',
  eyebrow: 'GATE · Electronics & Communication',
  session: GATE_SESSION,
  sessionLabel: `GATE ${GATE_SESSION}`,
  copy: {
    examNoun: 'GATE exam',
    heroTitle: `GATE ${GATE_SESSION} ECE`,
    testStyle: 'GATE-pattern',
    patternLabel: 'Exam pattern',
    questionNoun: 'questions',
    syllabusNote:
      'Subjects follow the official GATE Electronics and Communication Engineering (EC) syllabus. Every paper also has a 15-mark General Aptitude section. Check the GATE 2027 brochure for any changes.',
    noticesEmpty: 'GATE 2027 dates, application deadlines, admit cards, answer keys and results will appear here as soon as they are announced.',
    papersBlurb: 'Official GATE EC question papers with answer keys, year by year.',
    ctaLine: 'Pick the subject you find hardest and solve ten questions. Steady daily practice is what moves a GATE rank.',
  },
  boardExam: GATE_EXAM,
  coreSubjects: 'Networks, Signals and Systems, Electronic Devices, Analog and Digital Circuits, Control, Communications and Electromagnetics',
  heroDescription:
    'The GATE Electronics & Communication syllabus subject by subject, with practice questions, notes, mind maps and mock tests for Network Theory, Signals and Systems, Electronic Devices, Analog Circuits, Digital Logic, Control Systems, Communications, Electromagnetics and Engineering Maths.',
  keyFacts: [
    { label: 'GATE 2027', value: 'First half of February 2027 (expected)' },
    { label: 'Paper', value: '3 hours · 65 questions · 100 marks' },
    { label: 'Negative marking', value: 'MCQs only: −1/3 or −2/3 per wrong answer' },
    { label: 'Score validity', value: '3 years from the result' },
  ],
  patternIntro:
    'GATE EC is one 3-hour, computer-based paper of 65 questions for 100 marks: 15 marks of General Aptitude and 85 marks of Engineering Mathematics and core electronics and communication.',
  examPattern: gatePattern('Engineering Maths + Electronics & Communication'),
  patternHighlights: GATE_PATTERN_HIGHLIGHTS,
  patternSource: GATE_PATTERN_SOURCE,
  roadmap: GATE_ROADMAP,
  faqs: [
    {
      question: 'What is the GATE ECE exam pattern?',
      answer:
        'One 3-hour computer-based paper with 65 questions worth 100 marks. General Aptitude has 10 questions for 15 marks; the remaining 55 questions (85 marks) cover Engineering Mathematics and the core EC subjects. Questions are MCQ, MSQ or numerical answer type.',
    },
    {
      question: 'Which subjects are in the GATE ECE syllabus?',
      answer:
        'Engineering Mathematics, Network Theory, Signals and Systems, Electronic Devices, Analog Circuits, Digital Circuits, Control Systems, Communications and Electromagnetics — plus General Aptitude, which is common to every paper.',
    },
    {
      question: 'What can I do with a GATE ECE score?',
      answer:
        'GATE scores are used for M.Tech, ME and MS admissions at IITs, NITs, IIITs and other institutes (through COAP, CCMT or the institute directly), for many PSU recruitments in electronics, power and telecom, and for some research fellowships.',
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

import type { CbseBoard, CbseSubjectKey } from './types';

// Editorial content for the CBSE Class 10 landing. Review every academic session.

// Exact match on the slug without its "-class-10" suffix. (A substring match sent
// "home-science-class-10" to Science and gave Home Science the Science paper pattern.)
const KEY_BY_SLUG: Record<string, CbseSubjectKey> = {
  mathematics: 'maths',
  science: 'science',
  'social-science': 'social-science',
  english: 'english',
};

function subjectKeyFor(slug: string): CbseSubjectKey | null {
  return KEY_BY_SLUG[slug.replace(/-class-10$/, '')] ?? null;
}

export const CBSE_CLASS_10: CbseBoard = {
  examSlug: 'cbse-class-10-board',
  label: 'CBSE Class 10',
  shortLabel: 'Class 10',
  eyebrow: 'CBSE · Class 10',
  session: '2026–27',
  sessionLabel: 'Session 2026–27',
  copy: {
    examNoun: 'board exam',
    heroTitle: 'CBSE Class 10 Board Exam',
    testStyle: 'board-style',
    patternLabel: 'Paper pattern',
    questionNoun: 'MCQs',
    syllabusNote: 'Chapters follow the NCERT textbooks prescribed by CBSE. Always check the official CBSE curriculum for your session for deleted or added topics.',
    noticesEmpty: 'New CBSE Class 10 circulars, date sheets and results will appear here as soon as CBSE releases them.',
    papersBlurb: 'Official CBSE sample papers with marking schemes, to read online.',
    ctaLine: 'Pick the chapter you find hardest and solve ten questions. Small daily wins add up to a strong board result.',
  },
  /**
   * Expected start of the main (Phase 1) board exam. CBSE hasn't released the 2027 date
   * sheet yet, so this is an estimate based on previous years (mid-February) and is shown
   * as such. Board papers start at 10:30 am IST.
   */
  boardExam: { startsOn: '2027-02-17T10:30:00+05:30', isTentative: true, label: 'Main exam (Phase 1)' },
  coreSubjects: 'Maths, Science, Social Science and English',
  heroDescription:
    'The full Class 10 syllabus chapter by chapter, with practice MCQs, notes, mock tests, official sample papers and the latest CBSE notifications for Maths, Science, Social Science and English.',
  keyFacts: [
    { label: 'Main board exam', value: 'From mid-February 2027 (expected)' },
    { label: 'Optional second exam', value: 'May — improve up to three subjects' },
    { label: 'Marks per subject', value: '80 theory + 20 internal assessment' },
    { label: 'Pass mark', value: '33% in each subject' },
  ],
  patternIntro: 'Every main subject has an 80-mark written paper and 20 marks of internal assessment from your school.',
  // Section structure per the CBSE 2025–26 sample question papers.
  patterns: {
    maths: {
      theoryMarks: 80,
      internalMarks: 20,
      internalLabel: 'internal assessment',
      durationHours: 3,
      sections: [
        { name: 'A', questionType: '20 MCQs incl. 2 assertion–reason (1 mark each)', marks: 20 },
        { name: 'B', questionType: '5 very short answers (2 marks each)', marks: 10 },
        { name: 'C', questionType: '6 short answers (3 marks each)', marks: 18 },
        { name: 'D', questionType: '4 long answers (5 marks each)', marks: 20 },
        { name: 'E', questionType: '3 case-based questions (4 marks each)', marks: 12 },
      ],
      note: 'Choose Mathematics Standard (041) if you plan to take Maths in Class 11, otherwise Basic (241). Both follow this structure.',
    },
    science: {
      theoryMarks: 80,
      internalMarks: 20,
      internalLabel: 'internal assessment',
      durationHours: 3,
      sections: [
        { name: 'A', questionType: '20 MCQs incl. 4 assertion–reason (1 mark each)', marks: 20 },
        { name: 'B', questionType: '6 very short answers (2 marks each)', marks: 12 },
        { name: 'C', questionType: '7 short answers (3 marks each)', marks: 21 },
        { name: 'D', questionType: '3 long answers (5 marks each)', marks: 15 },
        { name: 'E', questionType: '3 case-based questions (4 marks each)', marks: 12 },
      ],
    },
    'social-science': {
      theoryMarks: 80,
      internalMarks: 20,
      internalLabel: 'internal assessment',
      durationHours: 3,
      sections: [
        { name: 'A', questionType: '20 MCQs (1 mark each)', marks: 20 },
        { name: 'B', questionType: '4 very short answers (2 marks each)', marks: 8 },
        { name: 'C', questionType: '5 short answers (3 marks each)', marks: 15 },
        { name: 'D', questionType: '4 long answers (5 marks each)', marks: 20 },
        { name: 'E', questionType: '3 case-based questions (4 marks each)', marks: 12 },
        { name: 'F', questionType: 'Map work — History and Geography', marks: 5 },
      ],
    },
    english: {
      theoryMarks: 80,
      internalMarks: 20,
      internalLabel: 'internal assessment',
      durationHours: 3,
      sections: [
        { name: 'A', questionType: 'Reading — two unseen passages', marks: 20 },
        { name: 'B', questionType: 'Grammar and writing (letter, analytical paragraph)', marks: 20 },
        { name: 'C', questionType: 'Literature — First Flight and Footprints without Feet', marks: 40 },
      ],
    },
  },
  patternHighlights: [
    { label: 'Theory paper', value: '80 marks', detail: '3 hours, one paper per subject' },
    { label: 'Internal assessment', value: '20 marks', detail: 'Periodic tests, notebooks, projects' },
    { label: 'To pass', value: '33%', detail: 'Per subject, theory + internal combined' },
    { label: 'Competency-based', value: '~50%', detail: 'Case-based, source-based, application questions' },
  ],
  patternSource: 'Based on the CBSE 2025–26 sample question papers. Check the official sample papers for your session before the exam.',
  roadmap: [
    {
      id: 'foundation',
      title: 'Build the foundation',
      window: 'April – September',
      months: [4, 5, 6, 7, 8, 9],
      focus: ['Read every NCERT chapter once', 'Solve in-text and exercise questions', 'Make short notes as you go'],
    },
    {
      id: 'complete',
      title: 'Finish the syllabus',
      window: 'October – November',
      months: [10, 11],
      focus: ['Close pending chapters', 'Chapter-wise PYQs after each chapter', 'Mark weak chapters for revision'],
    },
    {
      id: 'pre-boards',
      title: 'Pre-boards & sample papers',
      window: 'December – January',
      months: [12, 1],
      focus: ['Timed full papers every week', 'Solve the latest CBSE sample papers', 'Revise mistakes, not just chapters'],
    },
    {
      id: 'boards',
      title: 'Board exam',
      window: 'February – March',
      months: [2, 3],
      focus: ['Light revision of formulas, maps and diagrams', 'Sleep and timing over late-night cramming', 'Practise answer presentation'],
    },
    {
      id: 'second-exam',
      title: 'Optional second exam',
      window: 'May',
      months: [5],
      focus: ['Improve scores in up to three subjects', 'Focus only on the subjects you chose'],
    },
  ],
  faqs: [
    {
      question: 'How many board exams are there for CBSE Class 10?',
      answer:
        'From 2026, CBSE holds two Class 10 board exams. The main exam in February is compulsory. A second exam in May is optional and lets you improve your score in up to three subjects (Science, Mathematics, Social Science and languages). Your better score counts.',
    },
    {
      question: 'What are the passing marks for CBSE Class 10?',
      answer: 'You need at least 33% in each subject, counting the 80-mark theory paper and the 20-mark internal assessment together. That is 33 out of 100.',
    },
    {
      question: 'Should I choose Mathematics Standard or Basic?',
      answer:
        'Choose Standard (041) if you might take Mathematics in Class 11. Basic (241) covers the same chapters with easier questions and is for students who will not continue with Maths.',
    },
    {
      question: 'How much do previous year questions help?',
      answer:
        'A lot. CBSE repeats question styles and frequently tested concepts, especially in case-based and assertion–reason questions. Solve PYQs chapter by chapter, then full papers under a 3-hour timer.',
    },
    {
      question: 'Is NCERT enough for CBSE Class 10?',
      answer:
        'NCERT textbooks are the base for every question in the board paper. Read them thoroughly first, then practise PYQs and sample papers to learn how questions are framed.',
    },
  ],
  subjectKeyFor,
  shortSubjectName: (name) => name.replace(/\s*\(class\s*10\)\s*$/i, ''),
};

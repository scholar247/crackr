import type { ExamPaperPattern, Faq, RoadmapPhase } from '../cbse/types';

// Editorial content common to every GATE paper (CSE, ECE…): the paper format, the prep
// year and the general FAQs. Paper-specific files (./cse.ts, ./ece.ts) add their subjects
// and wording. Review when the GATE 2027 information brochure is out (usually August):
// the format below is the one used every year since 2021.

export const GATE_SESSION = '2027';

/**
 * Expected start of GATE 2027. The organising institute announces the dates with the
 * brochure; recent exams ran over the first two weekends of February (forenoon session
 * from 9:30 am IST), so this is shown as an estimate.
 */
export const GATE_EXAM = { startsOn: '2027-02-06T09:30:00+05:30', isTentative: true, label: 'GATE 2027' };

/** The paper format: 65 questions, 100 marks, 3 hours, General Aptitude in every paper. */
export function gatePattern(subjectPart: string): ExamPaperPattern {
  return {
    durationHours: 3,
    totalQuestions: 65,
    totalMarks: 100,
    sections: [
      { name: 'General Aptitude', questions: '10 (5 × 1 mark, 5 × 2 marks)', marks: 15, detail: 'Verbal, quantitative, analytical and spatial aptitude — the same section in every GATE paper.' },
      { name: subjectPart, questions: '55 (25 × 1 mark, 30 × 2 marks)', marks: 85, detail: 'Engineering Mathematics (about 13 marks) and the core subjects of the paper.' },
    ],
    questionTypes: [
      { name: 'MCQ', full: 'Multiple choice — one correct option out of four', marking: '1 or 2 marks', negative: '−1/3 for a wrong 1-mark answer, −2/3 for a wrong 2-mark answer' },
      { name: 'MSQ', full: 'Multiple select — one or more correct options', marking: '1 or 2 marks, only if every correct option is chosen', negative: 'None, and no partial marks' },
      { name: 'NAT', full: 'Numerical answer — type the value, no options', marking: '1 or 2 marks (some answers accept a range)', negative: 'None' },
    ],
    notes: [
      'Computer-based test with an on-screen virtual scientific calculator; personal calculators are not allowed.',
      'Papers with many candidates may be held in more than one session; marks are then normalised across sessions.',
      'Unanswered questions carry no penalty, so skip an MCQ you would only guess.',
    ],
  };
}

export const GATE_PATTERN_HIGHLIGHTS = [
  { label: 'Duration', value: '3 hours', detail: 'Computer-based, with a virtual calculator' },
  { label: 'Paper', value: '65 Qs · 100 marks', detail: '1-mark and 2-mark questions' },
  { label: 'General Aptitude', value: '15 marks', detail: '10 questions, common to every paper' },
  { label: 'Negative marking', value: 'MCQs only', detail: '−1/3 (1-mark) or −2/3 (2-mark) per wrong answer' },
];

export const GATE_PATTERN_SOURCE = 'Based on the GATE paper format used every year since 2021. Confirm the details in the official GATE 2027 information brochure.';

export const GATE_ROADMAP: RoadmapPhase[] = [
  {
    id: 'foundation',
    title: 'Build the foundation',
    window: 'June – August',
    months: [6, 7, 8],
    focus: ['Study one core subject at a time from a standard textbook', 'Make short notes and a formula sheet per subject', 'Practise Engineering Maths alongside — it is in every paper'],
  },
  {
    id: 'cover',
    title: 'Apply & cover the syllabus',
    window: 'September – October',
    months: [9, 10],
    focus: ['Fill the application form before the window closes', 'Finish the remaining subjects', 'Solve previous year questions subject by subject'],
  },
  {
    id: 'mocks',
    title: 'Revise & take mocks',
    window: 'November – December',
    months: [11, 12],
    focus: ['One full-length timed mock a week', 'Daily General Aptitude practice — 15 easy marks', 'Revise weak subjects from your own notes'],
  },
  {
    id: 'sprint',
    title: 'Final sprint & the exam',
    window: 'January – February',
    months: [1, 2],
    focus: ['Download the admit card and check your centre', 'Mocks in your exam slot, with the virtual calculator', 'Formula sheets and PYQs only — no new topics'],
  },
  {
    id: 'results',
    title: 'Results & admissions',
    window: 'March – May',
    months: [3, 4, 5],
    focus: ['Check the answer key and raise objections if needed', 'Results are usually out in March', 'Apply for M.Tech (COAP, CCMT) and PSU openings'],
  },
];

/** FAQs that hold for every GATE paper; paper files add their own first. */
export const GATE_COMMON_FAQS: Faq[] = [
  {
    question: 'Is there negative marking in GATE?',
    answer:
      'Only for multiple choice questions (MCQs): a wrong answer costs 1/3 of a mark on a 1-mark question and 2/3 on a 2-mark question. Multiple select (MSQ) and numerical answer (NAT) questions have no negative marking, and unanswered questions never lose marks.',
  },
  {
    question: 'Who is eligible for GATE?',
    answer:
      'Students in the third or a higher year of an undergraduate degree, and anyone who has already completed one, in engineering, technology, science, architecture, commerce or arts. There is no age limit. Check the official brochure for the full list of qualifying degrees.',
  },
  {
    question: 'How long is a GATE score valid?',
    answer: 'A GATE score is valid for three years from the date the results are announced, for M.Tech and other postgraduate admissions. PSUs usually ask for the score of a specific recent year — check each recruitment notice.',
  },
  {
    question: 'Can I take two GATE papers?',
    answer: 'Yes. You can appear in up to two papers, from the combinations allowed in the information brochure, as long as they are scheduled in different sessions.',
  },
];

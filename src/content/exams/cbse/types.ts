// Shape of the editorial content behind a board-style exam landing: the parts that don't
// live in the database — paper pattern, dates, roadmap, FAQs and wording. The CBSE boards
// (Class 10, Class 12) have a file next to this one; GATE papers live in ../gate. Review
// each every session (CBSE publishes its date sheet around December; GATE announces dates
// with its information brochure in late summer).

export type CbseSubjectKey =
  | 'maths'
  | 'science'
  | 'social-science'
  | 'english'
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'economics'
  | 'business-studies'
  | 'computer-science'
  // GATE (engineering) subjects
  | 'engineering-maths'
  | 'discrete-maths'
  | 'digital-logic'
  | 'architecture'
  | 'programming'
  | 'algorithms'
  | 'theory-of-computation'
  | 'compilers'
  | 'operating-systems'
  | 'databases'
  | 'networks'
  | 'electronic-devices'
  | 'analog-circuits'
  | 'network-theory'
  | 'signals'
  | 'control-systems'
  | 'communication'
  | 'electromagnetics';

export interface PaperSection {
  name: string;
  questionType: string;
  marks: number;
}

export interface SubjectPattern {
  theoryMarks: number;
  internalMarks: number;
  /** What the non-theory marks are for: "internal assessment", "practical", "project". */
  internalLabel: string;
  durationHours: number;
  sections: PaperSection[];
  note?: string;
}

export interface RoadmapPhase {
  id: string;
  title: string;
  window: string;
  /** Months (1–12) this phase covers — used to highlight where the student is today. */
  months: number[];
  focus: string[];
}

/**
 * One paper for the whole exam (entrance exams such as GATE), as opposed to CBSE's
 * paper per subject. Shown on the pattern page instead of the per-subject breakdown.
 */
export interface ExamPaperPattern {
  durationHours: number;
  totalQuestions: number;
  totalMarks: number;
  /** Parts of the paper, e.g. General Aptitude / Engineering Maths + subject. */
  sections: { name: string; questions: string; marks: number; detail: string }[];
  /** Question formats and how each is marked. */
  questionTypes: { name: string; full: string; marking: string; negative: string }[];
  notes: string[];
}

/**
 * Words that differ between a school board and an entrance exam. Everything else on the
 * pages is built from labels, so this is the whole of the per-exam wording.
 */
export interface BoardCopy {
  /** "board exam" / "GATE exam" — "how to revise for the Class 10 board exam". */
  examNoun: string;
  /** H1 before "Preparation": "CBSE Class 10 Board Exam" / "GATE 2027 CSE". */
  heroTitle: string;
  /** Mock tests are "board-style" / "GATE-pattern". */
  testStyle: string;
  /** Nav label of the pattern page: "Paper pattern" / "Exam pattern". */
  patternLabel: string;
  /** "MCQs" / "questions" — GATE also has MSQ and NAT questions. */
  questionNoun: string;
  /** Note under the syllabus. */
  syllabusNote: string;
  /** Empty notification board. */
  noticesEmpty: string;
  /** Whose papers: "official CBSE sample papers with marking schemes". */
  papersBlurb: string;
  /** Last line of the home page CTA. */
  ctaLine: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface CbseBoard {
  examSlug: string;
  /** "CBSE Class 10" / "GATE CSE" — used in titles and headings. */
  label: string;
  /** "Class 10" (where CBSE is already obvious) / "GATE CSE". */
  shortLabel: string;
  /** Small caps line above headings: "CBSE · Class 10" / "GATE · CS & IT". */
  eyebrow: string;
  session: string;
  /** "Session 2026–27" / "GATE 2027". */
  sessionLabel: string;
  copy: BoardCopy;
  boardExam: { startsOn: string; isTentative: boolean; label: string };
  /** "Maths, Science, Social Science and English" — the core subjects, for copy. */
  coreSubjects: string;
  heroDescription: string;
  /** Quick facts for the "exam at a glance" card on the home page. */
  keyFacts: { label: string; value: string }[];
  /** Per-subject papers (CBSE). Entrance exams have one paper instead (`examPattern`). */
  patterns?: Partial<Record<CbseSubjectKey, SubjectPattern>>;
  /** Single exam-wide paper (entrance exams); takes the place of `patterns` on the pattern page. */
  examPattern?: ExamPaperPattern;
  patternIntro: string;
  patternHighlights: { label: string; value: string; detail: string }[];
  patternSource: string;
  roadmap: RoadmapPhase[];
  faqs: Faq[];
  /** Maps a syllabus subject slug (e.g. "mathematics-class-10") to its editorial key. */
  subjectKeyFor: (slug: string) => CbseSubjectKey | null;
  /** Display name for a syllabus subject: "Mathematics (Class 10)" → "Mathematics". */
  shortSubjectName: (name: string) => string;
  /** Subject slugs in the order to show them (the syllabus tree has no order of its own); others follow. */
  subjectOrder?: string[];
  /**
   * Exam-specific sections beyond the shared ones (e.g. GATE's Eligibility and After GATE
   * pages). They join the section menu and the "continue your preparation" links on every
   * inner page, including the shared ones, so the menu is the same wherever you are.
   */
  extraSections?: ExtraSection[];
  /**
   * Hides previous year questions and papers (menu, bottom bar, subject and chapter pages,
   * the papers pages themselves) until there is enough of them to be worth showing.
   */
  hidePyqs?: boolean;
}

export interface ExtraSection {
  /** Path segment under /exams/<slug>/, also the nav key (picks the icon and colour). */
  key: string;
  label: string;
  description: string;
}

/** The roadmap phase for a given date, by month in IST (the audience's calendar). */
export function currentPhase(roadmap: RoadmapPhase[], now = new Date()): RoadmapPhase {
  const istMonth = new Date(now.getTime() + 5.5 * 60 * 60 * 1000).getUTCMonth() + 1;
  // Later phases win where months overlap (e.g. May: new session vs. second exam) — the
  // later one is the more urgent.
  return [...roadmap].reverse().find((p) => p.months.includes(istMonth)) ?? roadmap[0];
}

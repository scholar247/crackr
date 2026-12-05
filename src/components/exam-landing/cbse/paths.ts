import { SAMPLE_PAPER_EXAMS, paperWords, samplePapersPath, type PaperWords } from '@/lib/sample-papers';
import { noticeHref } from '@/lib/notifications';
import { mindMapsPath } from '@/lib/mind-maps';
import type { ExamNavItem, NextStep } from '@/components/exam-landing/shared/exam-page-shell';
import type { CbseBoard } from '@/content/exams/cbse/types';

// URL map for a board-style landing (CBSE classes, GATE papers). Inner pages are resolved by ./routes.tsx under
// /exams/{slug}/… (sample papers and mind maps resolve their own deeper paths there);
// notifications live on the home page.

export const CBSE_SECTIONS = ['syllabus', 'paper-pattern', 'practice', 'notes', 'mock-tests'] as const;
export type CbseSection = (typeof CBSE_SECTIONS)[number];

export function cbsePath(examSlug: string, section?: CbseSection | 'notifications' | 'sample-papers' | 'mind-maps'): string {
  // Notifications live in the board at the top of the exam home page.
  if (section === 'notifications') return noticeHref(examSlug);
  if (section === 'sample-papers') return samplePapersPath(examSlug);
  if (section === 'mind-maps') return mindMapsPath(examSlug);
  return `/exams/${examSlug}${section ? `/${section}` : ''}`;
}

// `string & {}` admits a board's extra sections (board.extraSections) while keeping
// autocomplete for the shared ones.
export type CbseNavKey = 'overview' | CbseSection | 'sample-papers' | 'mind-maps' | (string & {});

/** What this exam's papers are called: CBSE "Sample Papers" / GATE "Previous Year Papers". */
export function boardPaperWords(board: CbseBoard): PaperWords {
  return paperWords(SAMPLE_PAPER_EXAMS[board.examSlug] ?? {});
}

/** How a paper's year reads for this exam: "2026–27" (board session) or "2026" (entrance). */
export function boardPaperPeriod(board: CbseBoard, year: number): string {
  return SAMPLE_PAPER_EXAMS[board.examSlug]?.isBoard === false ? String(year) : `${year - 1}–${String(year).slice(2)}`;
}

const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase();

export function cbseNavItems(board: CbseBoard): (ExamNavItem & { key: CbseNavKey })[] {
  const examSlug = board.examSlug;
  const extras = (board.extraSections ?? []).map((s) => ({ key: s.key, label: s.label, href: `/exams/${examSlug}/${s.key}` }));
  return [
    { key: 'overview', label: 'Overview', href: cbsePath(examSlug) },
    { key: 'syllabus', label: 'Syllabus', href: cbsePath(examSlug, 'syllabus') },
    { key: 'notes', label: 'Notes', href: cbsePath(examSlug, 'notes') },
    { key: 'mind-maps', label: 'Mind maps', href: cbsePath(examSlug, 'mind-maps') },
    { key: 'practice', label: `Practice ${board.copy.questionNoun}`, href: cbsePath(examSlug, 'practice') },
    { key: 'sample-papers', label: sentence(boardPaperWords(board).Papers), href: cbsePath(examSlug, 'sample-papers') },
    { key: 'mock-tests', label: 'Mock tests', href: cbsePath(examSlug, 'mock-tests') },
    { key: 'paper-pattern', label: board.copy.patternLabel, href: cbsePath(examSlug, 'paper-pattern') },
    ...extras,
  ].filter((i) => !(board.hidePyqs && i.key === 'sample-papers'));
}

/** "Continue your preparation" links — descriptive anchors for internal linking. */
export function cbseSteps(board: CbseBoard): Record<CbseNavKey, NextStep> {
  const slug = board.examSlug;
  const c = board.shortLabel;
  const w = boardPaperWords(board);
  const q = board.copy.questionNoun;
  const steps: Record<CbseNavKey, NextStep> = {
    overview: { key: 'overview', label: `${board.label} overview`, description: `Back to the ${c} preparation hub`, href: cbsePath(slug) },
    syllabus: { key: 'syllabus', label: `${c} syllabus`, description: 'Every subject and chapter, with topics', href: cbsePath(slug, 'syllabus') },
    notes: { key: 'notes', label: `${c} notes`, description: 'Chapter notes and revision guides', href: cbsePath(slug, 'notes') },
    'mind-maps': { key: 'mind-maps', label: `${c} mind maps`, description: 'Chapter-wise interactive mind maps for revision', href: cbsePath(slug, 'mind-maps') },
    practice: { key: 'practice', label: `${c} practice ${q}`, description: 'Subject and chapter-wise questions with solutions', href: cbsePath(slug, 'practice') },
    'sample-papers': { key: 'sample-papers', label: `${c} ${w.Papers.toLowerCase()}`, description: `Official papers with ${w.scheme}s`, href: cbsePath(slug, 'sample-papers') },
    'mock-tests': { key: 'mock-tests', label: `${c} mock tests`, description: `Timed ${board.copy.testStyle} tests and your scores`, href: cbsePath(slug, 'mock-tests') },
    'paper-pattern': {
      key: 'paper-pattern',
      label: `${c} ${board.copy.patternLabel.toLowerCase()}`,
      description: board.examPattern ? 'Sections, question types and negative marking' : 'Sections, marks and question types by subject',
      href: cbsePath(slug, 'paper-pattern'),
    },
    ...Object.fromEntries(
      (board.extraSections ?? []).map((s) => [s.key, { key: s.key, label: `${c} ${s.label.toLowerCase()}`, description: s.description, href: `/exams/${slug}/${s.key}` }]),
    ),
  };
  // Hidden sections drop out of every "continue" list (callers index only keys they expect).
  return board.hidePyqs ? (Object.fromEntries(Object.entries(steps).filter(([k]) => k !== 'sample-papers')) as Record<CbseNavKey, NextStep>) : steps;
}

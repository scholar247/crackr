// Previous-year questions (PYQs): pure helpers shared by the admin form, the hub and paper
// pages, the practice browser and tests. No server imports.
//
// A PYQ is an ordinary question with a source: the exam year it was asked in, and
// optionally the paper (an uploaded previous-year paper) and its question number there.

/** Practice-browser query param that limits questions to PYQs. */
export const PYQ_PARAM = 'pyq';

/** Free-form tag that marked PYQs before questions carried a source year. Still counted. */
export const LEGACY_PYQ_TAG = 'pyq';

/** Earliest year accepted for a PYQ (GATE has run since 1984; boards for longer). */
export const PYQ_MIN_YEAR = 1980;

export interface PyqSource {
  year: number;
  questionNo?: number | null;
  /** The paper's subject as uploaded, e.g. "CS Set 1" — distinguishes sessions of one year. */
  paper?: string | null;
}

/**
 * Short provenance label: "GATE CSE 2025 · Q.34", or "GATE CSE 2025 (CS Set 2) · Q.12" when
 * the year had more than one paper. The paper is only named when it adds something beyond
 * the exam label (a paper called "Computer Science" under GATE CSE is left out).
 */
export function pyqLabel(examLabel: string, src: PyqSource, opts: { namePaper?: boolean } = {}): string {
  const paper = opts.namePaper && src.paper ? ` (${src.paper})` : '';
  const q = src.questionNo ? ` · Q.${src.questionNo}` : '';
  return `${examLabel} ${src.year}${paper}${q}`;
}

export interface YearCount {
  year: number;
  count: number;
}

/** Years a set of PYQs was asked in, newest first, with how many questions each year. */
export function yearCounts(years: number[]): YearCount[] {
  const counts = new Map<number, number>();
  for (const y of years) counts.set(y, (counts.get(y) ?? 0) + 1);
  return [...counts].map(([year, count]) => ({ year, count })).sort((a, b) => b.year - a.year);
}

/** "Asked in 2025, 2023 and 2021" — or "Asked in 2025, 2024, 2023 and 4 more years" past `max`. */
export function askedInSentence(years: YearCount[], max = 4): string {
  if (years.length === 0) return '';
  const shown = years.slice(0, max).map((y) => String(y.year));
  const rest = years.length - shown.length;
  if (rest > 0) return `Asked in ${shown.join(', ')} and ${rest} more year${rest === 1 ? '' : 's'}`;
  if (shown.length === 1) return `Asked in ${shown[0]}`;
  return `Asked in ${shown.slice(0, -1).join(', ')} and ${shown[shown.length - 1]}`;
}

/**
 * Whether a year/question number pair is usable. Year: PYQ_MIN_YEAR…next year (a paper is
 * never from the future beyond the coming session). Question number: 1…500 when given.
 */
export function validPyqSource(src: { year: number; questionNo?: number | null }, now = new Date()): boolean {
  if (!Number.isInteger(src.year) || src.year < PYQ_MIN_YEAR || src.year > now.getFullYear() + 1) return false;
  if (src.questionNo != null && (!Number.isInteger(src.questionNo) || src.questionNo < 1 || src.questionNo > 500)) return false;
  return true;
}

export interface PaperQuestionRef {
  id: number;
  questionNo: number | null;
  /** Every curriculum node the question is tagged to (its own node and all ancestors). */
  nodeIds: string[];
}

export interface ChapterGroup<C> {
  chapter: C;
  /** Question numbers in the paper, ascending (questions without a number are counted, not listed). */
  questionNos: number[];
  count: number;
}

/**
 * A paper's questions grouped by chapter, in the order `chapters` is given (syllabus order).
 * A question tagged under two chapters counts in both; `untagged` counts those under none.
 */
export function groupByChapter<C extends { id: string }>(questions: PaperQuestionRef[], chapters: C[]): { groups: ChapterGroup<C>[]; untagged: number } {
  const groups = chapters.map((chapter) => ({ chapter, questionNos: [] as number[], count: 0 }));
  const index = new Map(chapters.map((c, i) => [c.id, i]));
  let untagged = 0;
  for (const q of questions) {
    const hits = new Set(q.nodeIds.map((n) => index.get(n)).filter((i): i is number => i !== undefined));
    if (hits.size === 0) untagged++;
    for (const i of hits) {
      groups[i].count++;
      if (q.questionNo != null) groups[i].questionNos.push(q.questionNo);
    }
  }
  for (const g of groups) g.questionNos.sort((a, b) => a - b);
  return { groups: groups.filter((g) => g.count > 0), untagged };
}

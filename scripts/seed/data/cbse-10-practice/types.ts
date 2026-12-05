// Shape of the Class 10 practice seed: per topic (or per chapter, when a chapter has no
// topics in the syllabus) five MCQs and one short study note. Facts follow the NCERT
// Class 10 textbooks (2023-24 rationalised editions).

export interface SeedMcq {
  stem: string;
  options: [string, string, string, string];
  /** Index (0–3) of the correct option. */
  answer: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
}

export interface SeedNote {
  title: string;
  summary: string;
  /** Markdown. */
  body: string;
}

export interface PracticePack {
  /** Subject slug in the syllabus, e.g. "science-class-10". */
  subject: string;
  /** Chapter name exactly as in the syllabus. */
  chapter: string;
  /** Topic name exactly as in the syllabus; omitted for a chapter without topics. */
  topic?: string;
  note: SeedNote;
  mcqs: SeedMcq[];
}

/** Compact MCQ helper: q(stem, [a, b, c, d], answerIndex, explanation, difficulty). */
export const q = (stem: string, options: [string, string, string, string], answer: 0 | 1 | 2 | 3, explanation: string, difficulty: SeedMcq['difficulty'] = 'MEDIUM'): SeedMcq => ({
  stem,
  options,
  answer,
  explanation,
  difficulty,
});

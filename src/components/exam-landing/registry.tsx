import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import type { LandingExam } from '@/server/services/exam-landing/cbse';
import { CBSE_CLASS_10 } from '@/content/exams/cbse/class-10';
import { CBSE_CLASS_12 } from '@/content/exams/cbse/class-12';
import { GATE_CSE } from '@/content/exams/gate/cse';
import { GATE_ECE } from '@/content/exams/gate/ece';
import { cbseLanding } from './cbse/routes';
import { gateLanding } from './gate/routes';
import { NIMCET_LANDING } from './nimcet/routes';

type RenderContext = { userId: string | null };

export interface ExamSubpage {
  /** Static metadata, or computed from the database (e.g. a sample paper's subject and year). */
  metadata: Metadata | ((exam: LandingExam) => Promise<Metadata>);
  render: (exam: LandingExam, ctx: RenderContext) => Promise<ReactNode>;
}

export interface ExamLanding {
  metadata: (exam: LandingExam) => Metadata;
  render: (exam: LandingExam, ctx: RenderContext) => Promise<ReactNode>;
  /** Inner pages under /exams/[slug]/…; null for an unknown path (→ 404). */
  subpage?: (path: string[]) => ExamSubpage | null;
  /** Inner page paths (relative to /exams/[slug]) to list in the sitemap. */
  sitemapPaths?: () => string[];
}

// Exam slug → purpose-built landing page. /exams/[slug] renders the entry here when one
// exists and falls back to the generic exam page otherwise — add an exam by adding a key.
export const EXAM_LANDINGS: Record<string, ExamLanding> = {
  [CBSE_CLASS_10.examSlug]: cbseLanding(CBSE_CLASS_10),
  [CBSE_CLASS_12.examSlug]: cbseLanding(CBSE_CLASS_12),
  // GATE papers have their own landing (components/exam-landing/gate) that reuses the
  // shared board inner pages; editorial content is in content/exams/gate.
  [GATE_CSE.examSlug]: gateLanding(GATE_CSE),
  [GATE_ECE.examSlug]: gateLanding(GATE_ECE),
  nimcet: NIMCET_LANDING,
};

/** Exams whose landing hides previous year papers for now (CbseBoard.hidePyqs) — their paper URLs 404, so keep them out of the sitemap. */
export const PAPERS_HIDDEN_EXAMS = new Set([CBSE_CLASS_10, CBSE_CLASS_12, GATE_CSE, GATE_ECE].filter((b) => b.hidePyqs).map((b) => b.examSlug));

export function getExamLanding(slug: string): ExamLanding | null {
  return EXAM_LANDINGS[slug] ?? null;
}

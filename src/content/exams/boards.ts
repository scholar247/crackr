import type { CbseBoard } from './cbse/types';
import { CBSE_CLASS_10 } from './cbse/class-10';
import { CBSE_CLASS_12 } from './cbse/class-12';
import { GATE_CSE } from './gate/cse';
import { GATE_ECE } from './gate/ece';

/**
 * Every exam served by the board-style landing (syllabus, notes, mind maps, practice,
 * papers, mocks, pattern, subject and chapter hubs). Keep in step with MIND_MAP_EXAM_SLUGS
 * in lib/mind-maps.ts.
 */
export const HUB_BOARDS: CbseBoard[] = [CBSE_CLASS_10, CBSE_CLASS_12, GATE_CSE, GATE_ECE];

export function boardForSlug(slug: string): CbseBoard | null {
  return HUB_BOARDS.find((b) => b.examSlug === slug) ?? null;
}

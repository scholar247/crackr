import type { CbseBoard } from '@/content/exams/cbse/types';
import { cbsePath, type CbseSection } from '../cbse/paths';

// URLs for a GATE paper's landing. The shared sections (syllabus, practice, notes, mock
// tests, mind maps, previous year papers, subject hubs) keep the board URLs from
// ../cbse/paths; GATE's own pages sit next to them at /exams/<slug>/<key>.

export type GateSection = 'eligibility';

/** Section keys GATE owns; resolved by ./routes.tsx before the shared subject hubs. */
export const GATE_SECTIONS: GateSection[] = ['eligibility'];

export function gatePath(examSlug: string, section?: CbseSection | GateSection | 'sample-papers' | 'mind-maps'): string {
  if (section && (GATE_SECTIONS as string[]).includes(section)) return `/exams/${examSlug}/${section}`;
  return cbsePath(examSlug, section as Parameters<typeof cbsePath>[1]);
}

/** "CS" / "EC" — the paper code students know it by. */
export const paperCode = (board: CbseBoard) => board.label.replace(/^GATE\s+/, '');

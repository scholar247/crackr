import { samplePaperRepository } from '@/server/repositories/sample-paper.repository';
import type { PyqSourceInput } from '@/schemas/question.schema';

/**
 * A PYQ's paper must be one of the question's exams' papers, from the same year — so a
 * GATE 2025 question can't point at a 2023 paper or another exam's. Returns an error
 * message, or null when the source is fine (or has no paper to check).
 */
export async function checkPyqSource(source: PyqSourceInput | undefined, examIds: string[]): Promise<string | null> {
  if (!source?.paperId) return null;
  const paper = await samplePaperRepository.findById(source.paperId);
  if (!paper) return 'The selected paper no longer exists';
  if (!examIds.includes(paper.examId)) return 'The selected paper belongs to a different exam';
  if (paper.year !== source.year) return `The selected paper is from ${paper.year}, not ${source.year}`;
  return null;
}

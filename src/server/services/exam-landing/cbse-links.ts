import { cache } from 'react';
import { taxonomyRepository } from '@/server/repositories/taxonomy.repository';
import { mindMapRepository } from '@/server/repositories/mind-map.repository';
import { cbseSubjectPath, isReservedSegment } from '@/lib/cbse-hubs';
import { MIND_MAP_EXAM_SLUGS, mindMapsPath, subjectSegment } from '@/lib/mind-maps';

// Cross-links between the CBSE sections: the section bar's "Subjects" menu, and "where does
// this belong" context for content shown outside the exam pages (blog notes, the practice
// browser). Read-only and cached per request.

const shortSubject = (name: string) => name.replace(/\s*\(Class \d+\)$/, '');
const examLabel = (name: string) => name.replace(/\s*Board$/i, '');

export interface NavSubject {
  name: string;
  href: string;
  chapters: { name: string; href: string }[];
}

/** Every subject and chapter of a CBSE class, linking to their hub pages. */
export const getCbseNavSubjects = cache(async (examSlug: string): Promise<NavSubject[]> => {
  const exam = await taxonomyRepository.findExamBySlug(examSlug);
  if (!exam) return [];
  const syllabus = await taxonomyRepository.getSyllabusTree(exam.id);
  return syllabus
    .filter((s) => !isReservedSegment(subjectSegment(s.slug)))
    .map((s) => ({
      name: shortSubject(s.name),
      href: cbseSubjectPath(examSlug, s.slug),
      chapters: s.children.filter((c) => c.nodeType === 'CHAPTER').map((c) => ({ name: c.name, href: cbseSubjectPath(examSlug, s.slug, c.slug) })),
    }))
    .filter((s) => s.chapters.length > 0);
});

export interface CbseContext {
  exam: { slug: string; label: string };
  subject: { name: string; href: string };
  chapter: { name: string; href: string; mindMapHref: string | null; practiceHref: string } | null;
}

/**
 * The CBSE class, subject and (if any) chapter that a set of curriculum node tags belongs
 * to — e.g. a note tagged to "Ohm's Law" → CBSE Class 10 › Science › Electricity. The most
 * specific match wins (a chapter over a bare subject); null when nothing matches.
 */
export const findCbseContext = cache(async (nodeIdsKey: string): Promise<CbseContext | null> => {
  const nodeIds = new Set(nodeIdsKey.split(',').filter(Boolean));
  if (nodeIds.size === 0) return null;
  let best: CbseContext | null = null;
  for (const slug of MIND_MAP_EXAM_SLUGS) {
    const exam = await taxonomyRepository.findExamBySlug(slug);
    if (!exam) continue;
    const syllabus = await taxonomyRepository.getSyllabusTree(exam.id);
    for (const subject of syllabus) {
      if (isReservedSegment(subjectSegment(subject.slug))) continue;
      const chapter = subject.children.find((c) => c.nodeType === 'CHAPTER' && nodeIds.has(c.id));
      if (!chapter && !nodeIds.has(subject.id)) continue;
      if (best?.chapter && !chapter) continue;
      const maps = chapter ? await mindMapRepository.listPublishedByExam(exam.id) : [];
      best = {
        exam: { slug, label: examLabel(exam.name) },
        subject: { name: shortSubject(subject.name), href: cbseSubjectPath(slug, subject.slug) },
        chapter: chapter
          ? {
              name: chapter.name,
              href: cbseSubjectPath(slug, subject.slug, chapter.slug),
              mindMapHref: maps.some((m) => m.chapterNodeId === chapter.id) ? mindMapsPath(slug, subject.slug, chapter.slug) : null,
              practiceHref: `/practice/exams/${slug}/questions?${new URLSearchParams({ subject: subject.id, chapter: chapter.id })}`,
            }
          : null,
      };
      if (chapter) return best;
    }
  }
  return best;
});

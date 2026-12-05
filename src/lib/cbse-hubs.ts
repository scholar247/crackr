import { subjectSegment } from './mind-maps';

// Subject and chapter hub pages for the CBSE boards:
//   /exams/<exam>/<subject>            e.g. /exams/cbse-class-10-board/science
//   /exams/<exam>/<subject>/<chapter>  e.g. /exams/cbse-class-10-board/science/life-processes
// Pure helpers shared by the pages, the sitemap and tests.

/** First path segments that belong to sections — a subject can never take one of these. */
export const CBSE_RESERVED_SEGMENTS = ['syllabus', 'notes', 'mind-maps', 'practice', 'sample-papers', 'mock-tests', 'paper-pattern', 'notifications'] as const;

export function isReservedSegment(segment: string): boolean {
  return (CBSE_RESERVED_SEGMENTS as readonly string[]).includes(segment);
}

/** "science-class-10" → /exams/cbse-class-10-board/science(/<chapter>). */
export function cbseSubjectPath(examSlug: string, subjectSlug: string, chapterSlug?: string): string {
  const base = `/exams/${examSlug}/${subjectSegment(subjectSlug)}`;
  return chapterSlug ? `${base}/${chapterSlug}` : base;
}

export interface ChapterSignals {
  hasMindMap: boolean;
  questionCount: number;
  articleCount: number;
  topicCount: number;
}

/**
 * Whether a chapter page has enough of its own content to be indexed. Pages that would only
 * repeat the chapter's name stay noindex (and out of the sitemap) until content arrives, so
 * thin pages never weigh on the rest of the site.
 */
export function isIndexableChapter(s: ChapterSignals): boolean {
  return s.hasMindMap || s.questionCount > 0 || s.articleCount > 0 || s.topicCount >= 3;
}

interface HubSyllabusSubject {
  slug: string;
  children: { id: string; slug: string; nodeType: string; children: unknown[] }[];
}

/**
 * Sitemap paths for one exam's hubs: every subject with chapters, plus each indexable
 * chapter. Subjects whose segment collides with a section are skipped (they couldn't be
 * routed).
 */
export function cbseHubSitemapPaths(
  examSlug: string,
  syllabus: HubSyllabusSubject[],
  signals: { mindMapChapterIds: ReadonlySet<string>; questionCounts: ReadonlyMap<string, number>; articleCounts: ReadonlyMap<string, number> },
): { path: string; level: 'subject' | 'chapter' }[] {
  const out: { path: string; level: 'subject' | 'chapter' }[] = [];
  for (const subject of syllabus) {
    if (isReservedSegment(subjectSegment(subject.slug))) continue;
    const chapters = subject.children.filter((c) => c.nodeType === 'CHAPTER');
    if (chapters.length === 0) continue;
    out.push({ path: cbseSubjectPath(examSlug, subject.slug), level: 'subject' });
    for (const c of chapters) {
      const indexable = isIndexableChapter({
        hasMindMap: signals.mindMapChapterIds.has(c.id),
        questionCount: signals.questionCounts.get(c.id) ?? 0,
        articleCount: signals.articleCounts.get(c.id) ?? 0,
        topicCount: c.children.length,
      });
      if (indexable) out.push({ path: cbseSubjectPath(examSlug, subject.slug, c.slug), level: 'chapter' });
    }
  }
  return out;
}

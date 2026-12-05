import { taxonomyRepository, type SyllabusNode } from '@/server/repositories/taxonomy.repository';
import { examSpotlightRepository } from '@/server/repositories/exam-spotlight.repository';
import { articleRepository } from '@/server/repositories/article.repository';
import { assessmentRepository } from '@/server/repositories/assessment.repository';
import { questionRepository } from '@/server/repositories/question.repository';
import { notificationRepository } from '@/server/repositories/notification.repository';
import { samplePaperRepository } from '@/server/repositories/sample-paper.repository';
import { mindMapRepository } from '@/server/repositories/mind-map.repository';
import { cache } from 'react';
import { mindMapsPath } from '@/lib/mind-maps';
import { cbseSubjectPath } from '@/lib/cbse-hubs';
import { blogsPath } from '@/server/services/blog-browse';
import { samplePapersPath } from '@/lib/sample-papers';
import { BOARD_NOTIFICATION_LIMIT, NEW_NOTICE_DAYS, noticeHref } from '@/lib/notifications';
import type { CbseBoard, CbseSubjectKey } from '@/content/exams/cbse/types';
import { PYQ_PARAM, yearCounts, type YearCount } from '@/lib/pyq';

export interface LandingExam {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}

export interface LandingTopic {
  id: string;
  slug: string;
  name: string;
  questionCount: number;
  practiceHref: string;
  /** Names of everything below the topic (subtopics), in syllabus order. */
  subtopics: string[];
}

export interface LandingChapter {
  id: string;
  slug: string;
  name: string;
  questionCount: number;
  articleCount: number;
  topicNames: string[];
  /** Direct children (topics), for topic-level practice. */
  topics: LandingTopic[];
  practiceHref: string;
  notesHref: string;
  /** Published mind map for this chapter, if any. */
  mindMapHref: string | null;
  /** Main topics in that mind map (0 when none). */
  mindMapTopics: number;
  /** The chapter's hub page (/exams/<exam>/<subject>/<chapter>). */
  hubHref: string;
  /** Published previous-year questions in the chapter (0 outside the hub pages). */
  pyqCount: number;
  /** Years they were asked in, newest first (only PYQs with a recorded year). */
  pyqYears: YearCount[];
  /** Practice limited to this chapter's PYQs. */
  pyqPracticeHref: string;
}

export interface LandingSubject {
  id: string;
  slug: string;
  name: string;
  key: CbseSubjectKey | null;
  questionCount: number;
  articleCount: number;
  chapters: LandingChapter[];
  practiceHref: string;
  notesHref: string;
  /** Published mind maps in this subject (0 → no link). */
  mindMapCount: number;
  mindMapsHref: string;
  /** The subject's hub page (/exams/<exam>/<subject>). */
  hubHref: string;
  /** Published previous-year questions in the subject (0 outside the hub pages). */
  pyqCount: number;
  pyqPracticeHref: string;
}

export interface LandingMock {
  id: string;
  title: string;
  durationSeconds: number | null;
  kind: 'official' | 'practice';
}

function practiceHref(examSlug: string, subjectId?: string, chapterId?: string, topicId?: string, opts: { pyq?: boolean } = {}) {
  const params = new URLSearchParams();
  if (subjectId) params.set('subject', subjectId);
  if (chapterId) params.set('chapter', chapterId);
  if (topicId) params.set('topic', topicId);
  if (opts.pyq) params.set(PYQ_PARAM, '1');
  const qs = params.toString();
  return `/practice/exams/${examSlug}/questions${qs ? `?${qs}` : ''}`;
}

function collectIds(nodes: SyllabusNode[], out: Set<string> = new Set()) {
  for (const n of nodes) {
    out.add(n.id);
    collectIds(n.children, out);
  }
  return out;
}

function leafNames(node: SyllabusNode): string[] {
  return node.children.flatMap((c) => [c.name, ...leafNames(c)]);
}

type MindMapSummary = { chapterNodeId: string; topicCount: number };

/** PYQ counts and years per node; empty where a page doesn't show them. */
interface PyqStats {
  counts: Map<string, number>;
  years: Map<string, number[]>;
}
const NO_PYQS: PyqStats = { counts: new Map(), years: new Map() };

/** Subjects → chapters → topics with live counts and links (shared by the home, syllabus and hub pages). */
function buildSubjects(
  exam: LandingExam,
  board: CbseBoard,
  syllabus: SyllabusNode[],
  {
    questionCounts,
    articleCounts,
    mindMaps,
    pyqs = NO_PYQS,
  }: { questionCounts: Map<string, number>; articleCounts: Map<string, number>; mindMaps: MindMapSummary[]; pyqs?: PyqStats },
): LandingSubject[] {
  const publishedMindMaps = new Set(mindMaps.map((m) => m.chapterNodeId));
  const mindMapTopics = new Map(mindMaps.map((m) => [m.chapterNodeId, m.topicCount]));
  // Configured order first (the tree itself is unordered); unlisted subjects keep their place after.
  const rank = (slug: string) => {
    const i = board.subjectOrder?.indexOf(slug) ?? -1;
    return i === -1 ? Number.MAX_SAFE_INTEGER : i;
  };
  const ordered = board.subjectOrder ? [...syllabus].sort((x, y) => rank(x.slug) - rank(y.slug)) : syllabus;
  return ordered.map((subject) => ({
    id: subject.id,
    slug: subject.slug,
    name: board.shortSubjectName(subject.name),
    key: board.subjectKeyFor(subject.slug),
    questionCount: questionCounts.get(subject.id) ?? 0,
    articleCount: articleCounts.get(subject.id) ?? 0,
    practiceHref: practiceHref(exam.slug, subject.id),
    notesHref: blogsPath(exam.slug, [subject]),
    mindMapCount: subject.children.filter((c) => publishedMindMaps.has(c.id)).length,
    mindMapsHref: mindMapsPath(exam.slug, subject.slug),
    hubHref: cbseSubjectPath(exam.slug, subject.slug),
    pyqCount: pyqs.counts.get(subject.id) ?? 0,
    pyqPracticeHref: practiceHref(exam.slug, subject.id, undefined, undefined, { pyq: true }),
    chapters: subject.children
      .filter((c) => c.nodeType === 'CHAPTER')
      .map((chapter) => ({
        id: chapter.id,
        slug: chapter.slug,
        name: chapter.name,
        questionCount: questionCounts.get(chapter.id) ?? 0,
        articleCount: articleCounts.get(chapter.id) ?? 0,
        topicNames: leafNames(chapter),
        // Tags include every ancestor, so a topic's count is everything at or below it — the
        // same set the practice browser shows when filtered to that topic.
        topics: chapter.children.map((topic) => ({
          id: topic.id,
          slug: topic.slug,
          name: topic.name,
          questionCount: questionCounts.get(topic.id) ?? 0,
          practiceHref: practiceHref(exam.slug, subject.id, chapter.id, topic.id),
          subtopics: leafNames(topic),
        })),
        practiceHref: practiceHref(exam.slug, subject.id, chapter.id),
        notesHref: blogsPath(exam.slug, [subject, chapter]),
        mindMapHref: publishedMindMaps.has(chapter.id) ? mindMapsPath(exam.slug, subject.slug, chapter.slug) : null,
        mindMapTopics: mindMapTopics.get(chapter.id) ?? 0,
        hubHref: cbseSubjectPath(exam.slug, subject.slug, chapter.slug),
        pyqCount: pyqs.counts.get(chapter.id) ?? 0,
        pyqYears: yearCounts(pyqs.years.get(chapter.id) ?? []),
        pyqPracticeHref: practiceHref(exam.slug, subject.id, chapter.id, undefined, { pyq: true }),
      })),
  }));
}

/**
 * Data for the subject and chapter hub pages: the syllabus with live counts and the class's
 * published sample papers — without the home page's extras (notifications, mocks, spotlight).
 * Cached per request, so metadata and render share one read.
 */
export const getCbseHubData = cache(async (exam: LandingExam, board: CbseBoard) => {
  const [syllabus, articleCounts, samplePapers, mindMaps] = await Promise.all([
    taxonomyRepository.getSyllabusTree(exam.id),
    articleRepository.countPublishedByNode(),
    samplePaperRepository.listPublishedByExam(exam.id),
    mindMapRepository.listPublishedByExam(exam.id),
  ]);
  const nodeIds = [...collectIds(syllabus)];
  const chapterIds = syllabus.flatMap((s) => s.children.filter((c) => c.nodeType === 'CHAPTER').map((c) => c.id));
  const [questionCounts, pyqCounts, pyqYears] = await Promise.all([
    questionRepository.countPublishedByNodes(nodeIds, exam.id),
    questionRepository.countPublishedByNodes(nodeIds, exam.id, { pyqOnly: true }),
    questionRepository.pyqYearsByNodes(chapterIds, exam.id),
  ]);
  return {
    subjects: buildSubjects(exam, board, syllabus, { questionCounts, articleCounts, mindMaps, pyqs: { counts: pyqCounts, years: pyqYears } }),
    samplePapers,
    links: { practice: practiceHref(exam.slug) },
  };
});

export type CbseHubData = Awaited<ReturnType<typeof getCbseHubData>>;

// Everything a CBSE board landing (home or inner page) shows, read through the existing
// repositories in one parallel batch. The progress lookup only runs for a signed-in viewer.
export async function getCbseLandingData(exam: LandingExam, userId: string | null, board: CbseBoard) {
  const [syllabus, spotlight, articleCounts, articles, practiceMocks, officialMocks, progressGroups, notifications, samplePapers, mindMaps] = await Promise.all([
    taxonomyRepository.getSyllabusTree(exam.id),
    examSpotlightRepository.getSpotlight(exam.id),
    articleRepository.countPublishedByNode(),
    articleRepository.findPublishedByExam(exam.id, 12),
    assessmentRepository.findPublicByExam(exam.id, 4),
    assessmentRepository.findOpenMocksForExams([exam.id], 4),
    userId ? assessmentRepository.getUserProgress(userId, 'exam') : Promise.resolve(null),
    notificationRepository.listBoardByExam(exam.id, BOARD_NOTIFICATION_LIMIT),
    samplePaperRepository.listPublishedByExam(exam.id),
    mindMapRepository.listPublishedByExam(exam.id),
  ]);
  const questionCounts = await questionRepository.countPublishedByNodes([...collectIds(syllabus)], exam.id);
  const subjects = buildSubjects(exam, board, syllabus, { questionCounts, articleCounts, mindMaps });

  // Chapters with a published mind map, interleaved across subjects so the home page's
  // spotlight shows variety (Science, Maths, English… rather than one subject first).
  // Subjects with the most maps lead; within a subject, the richest maps first.
  const bySubject = subjects
    .map((s) =>
      s.chapters
        .filter((c) => c.mindMapHref)
        .sort((a, b) => b.mindMapTopics - a.mindMapTopics)
        .map((c) => ({ chapterId: c.id, chapter: c.name, subject: s.name, subjectKey: s.key, href: c.mindMapHref!, topics: c.mindMapTopics })),
    )
    .sort((a, b) => b.length - a.length);
  const featuredMindMaps: { chapterId: string; chapter: string; subject: string; subjectKey: CbseSubjectKey | null; href: string; topics: number }[] = [];
  for (let i = 0; bySubject.some((list) => i < list.length); i++) for (const list of bySubject) if (list[i]) featuredMindMaps.push(list[i]);

  const mocks: LandingMock[] = [
    ...officialMocks.map((m) => ({ id: m.id, title: m.title, durationSeconds: m.durationSeconds, kind: 'official' as const })),
    ...practiceMocks.map((m) => ({ id: m.id, title: m.title, durationSeconds: m.durationSeconds, kind: 'practice' as const })),
  ];

  return {
    exam,
    board,
    subjects,
    stats: spotlight.stats,
    dailyProblem: spotlight.dailyProblem,
    articles,
    mocks,
    progress: progressGroups?.find((g) => g.meta === exam.slug) ?? null,
    signedIn: !!userId,
    // `isNew` is decided here (request time) rather than in a component, so render stays pure.
    notifications: notifications.map((n) => ({ ...n, isNew: Date.now() - n.publishedAt.getTime() < NEW_NOTICE_DAYS * 86_400_000 })),
    samplePaperCount: samplePapers.length,
    featuredMindMaps,
    mindMapCount: featuredMindMaps.length,
    // Whole days until the board exam starts (request time, like isNew above); null once it has begun.
    daysToExam: (() => {
      const days = Math.ceil((new Date(board.boardExam.startsOn).getTime() - Date.now()) / 86_400_000);
      return days > 0 ? days : null;
    })(),
    links: {
      practice: practiceHref(exam.slug),
      practiceHub: `/practice/exams/${exam.slug}`,
      /** Every published note for the exam on the blog (the landing's notes page links here for the full list). */
      notes: blogsPath(exam.slug),
      samplePapers: samplePapersPath(exam.slug),
      notifications: noticeHref(exam.slug),
    },
  };
}

export type CbseLandingData = Awaited<ReturnType<typeof getCbseLandingData>>;

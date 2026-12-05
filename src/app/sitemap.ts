import type { MetadataRoute } from 'next';
import { articleRepository } from '@/server/repositories/article.repository';
import { taxonomyRepository } from '@/server/repositories/taxonomy.repository';
import { SITE_URL as BASE_URL } from '@/lib/site-config';
import { EXAM_LANDINGS, PAPERS_HIDDEN_EXAMS } from '@/components/exam-landing/registry';
import { samplePaperRepository } from '@/server/repositories/sample-paper.repository';
import { samplePapersPath } from '@/lib/sample-papers';
import { notificationRepository } from '@/server/repositories/notification.repository';
import { mindMapRepository } from '@/server/repositories/mind-map.repository';
import { MIND_MAP_EXAM_SLUGS, mindMapSitemapPaths } from '@/lib/mind-maps';
import { cbseHubSitemapPaths } from '@/lib/cbse-hubs';
import { questionRepository } from '@/server/repositories/question.repository';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, exams, samplePapers, notificationsUpdated, mindMaps] = await Promise.all([
    articleRepository.findPublished(),
    taxonomyRepository.listPublicExams(),
    samplePaperRepository.listPublishedForSitemap(),
    notificationRepository.latestPublishedAtByExam(),
    mindMapRepository.listPublishedForSitemap(),
  ]);

  // Published mind maps only (chapter + subject + hub pages); syllabus trees resolve slugs.
  const mindMapExams = [...new Map(mindMaps.map((m) => [m.examSlug, m.examId])).entries()];
  const syllabusByExam = new Map(await Promise.all(mindMapExams.map(async ([slug, id]) => [slug, await taxonomyRepository.getSyllabusTree(id)] as const)));
  const mindMapEntries: MetadataRoute.Sitemap = mindMapSitemapPaths(
    mindMaps.map((m) => ({ examSlug: m.examSlug, chapterNodeId: m.chapterNodeId, publishedAt: m.publishedAt! })),
    syllabusByExam,
  ).map((e) => ({
    url: `${BASE_URL}${e.path}`,
    lastModified: e.lastModified,
    changeFrequency: 'monthly' as const,
    priority: e.level === 'chapter' ? 0.6 : 0.7,
  }));

  // CBSE subject and chapter hubs (/exams/<exam>/<subject>[/<chapter>]); thin chapters are left
  // out by the same rule that marks their pages noindex.
  const cbseExams = exams.filter(({ exam }) => (MIND_MAP_EXAM_SLUGS as readonly string[]).includes(exam.slug));
  const articleCounts = cbseExams.length ? await articleRepository.countPublishedByNode() : new Map<string, number>();
  const mapChapterIds = new Set(mindMaps.map((m) => m.chapterNodeId));
  const hubEntries: MetadataRoute.Sitemap = (
    await Promise.all(
      cbseExams.map(async ({ exam }) => {
        const syllabus = syllabusByExam.get(exam.slug) ?? (await taxonomyRepository.getSyllabusTree(exam.id));
        const ids: string[] = [];
        const walk = (n: { id: string; children: { id: string; children: unknown[] }[] }) => {
          ids.push(n.id);
          for (const c of n.children) walk(c as typeof n);
        };
        syllabus.forEach(walk);
        const questionCounts = await questionRepository.countPublishedByNodes(ids, exam.id);
        return cbseHubSitemapPaths(exam.slug, syllabus, { mindMapChapterIds: mapChapterIds, questionCounts, articleCounts }).map((e) => ({
          url: `${BASE_URL}${e.path}`,
          changeFrequency: 'weekly' as const,
          priority: e.level === 'subject' ? 0.8 : 0.7,
        }));
      }),
    )
  ).flat();

  const articleEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${BASE_URL}/blogs/${article.slug}`,
    lastModified: article.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  // An exam home page changes whenever a notification on its board does, so date it by
  // whichever is newer.
  const examEntries: MetadataRoute.Sitemap = exams.map(({ exam }) => {
    const noticeUpdated = notificationsUpdated.get(exam.id);
    return {
      url: `${BASE_URL}/exams/${exam.slug}`,
      lastModified: noticeUpdated && noticeUpdated > exam.updatedAt ? noticeUpdated : exam.updatedAt,
      changeFrequency: noticeUpdated ? ('daily' as const) : ('weekly' as const),
      priority: 0.7,
    };
  });

  // Inner pages of exams with a purpose-built landing (e.g. /exams/nimcet/syllabus), only
  // for exams that are publicly listed.
  const listedSlugs = new Set(exams.map(({ exam }) => exam.slug));
  const examSubpageEntries: MetadataRoute.Sitemap = Object.entries(EXAM_LANDINGS).flatMap(([slug, landing]) =>
    listedSlugs.has(slug)
      ? (landing.sitemapPaths?.() ?? []).map((path) => ({
          url: `${BASE_URL}/exams/${slug}/${path}`,
          changeFrequency: 'monthly' as const,
          priority: 0.6,
        }))
      : [],
  );

  // Sample papers: hub + one page per session + one per paper, each dated by its newest
  // paper so Google recrawls when a new subject or session is published.
  const newest = new Map<string, Date>();
  const bump = (path: string, at: Date) => {
    const prev = newest.get(path);
    if (!prev || at > prev) newest.set(path, at);
  };
  for (const p of samplePapers) {
    if (PAPERS_HIDDEN_EXAMS.has(p.examSlug)) continue;
    bump(samplePapersPath(p.examSlug), p.updatedAt);
    bump(samplePapersPath(p.examSlug, p.year), p.updatedAt);
    bump(samplePapersPath(p.examSlug, p.year, p.subjectSlug), p.updatedAt);
  }
  const samplePaperEntries: MetadataRoute.Sitemap = [...newest].map(([path, lastModified]) => ({
    url: `${BASE_URL}${path}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    // Hub pages rank for the head term ("CBSE Class 10 sample paper"); paper pages for the long tail.
    priority: path.split('/').length <= 4 ? 0.8 : path.split('/').length === 5 ? 0.7 : 0.6,
  }));

  return [
    { url: `${BASE_URL}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/exams`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/blogs`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.5 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.5 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.4 },
    { url: `${BASE_URL}/terms`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.4 },
    ...examEntries,
    ...examSubpageEntries,
    ...samplePaperEntries,
    ...hubEntries,
    ...mindMapEntries,
    ...articleEntries,
  ];
}

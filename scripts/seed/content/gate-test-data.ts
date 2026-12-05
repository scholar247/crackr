/**
 * Test content for the GATE CSE and GATE ECE landings, so every part of the pages has real
 * data to render: subject cards and practice counts, chapter and subject hubs, the practice
 * finder and question of the day, notes, notifications (including a "new" one), mind maps
 * and a public mock test.
 *
 * Run: npm run seed:gate-test   (after npm run seed:gate-cse / seed:gate-ece)
 *
 * Idempotent: questions carry a seed tag derived from their stem, notes and notifications
 * are keyed by slug, mind maps by chapter and mocks by title — re-running only adds what is
 * missing and never overwrites admin edits. Data: scripts/seed/data/gate-test-data.ts.
 */
import { createHash, randomUUID } from 'crypto';
import { and, eq, sql } from 'drizzle-orm';
import { db } from '@/server/db/client';
import { assessmentAccess, assessments, examNotifications, questions } from '@/server/db/schema';
import { taxonomyRepository, type SyllabusNode } from '@/server/repositories/taxonomy.repository';
import { questionRepository } from '@/server/repositories/question.repository';
import { articleRepository } from '@/server/repositories/article.repository';
import { notificationRepository } from '@/server/repositories/notification.repository';
import { mindMapRepository } from '@/server/repositories/mind-map.repository';
import { assessmentRepository } from '@/server/repositories/assessment.repository';
import { DEFAULT_CONTENT_AUTHOR_ID } from '@/server/auth/require-auth';
import { flattenTree, validateFlatTree, type MindMapSnapshot, type MindMapTreeNode } from '@/lib/mind-maps';
import type { NotificationInput } from '@/schemas/notification.schema';
import { slugify } from '@/lib/utils';
import { runSeed } from '../lib/upsert';
import { GATE_CSE_NOTES, GATE_CSE_PACKS, GATE_ECE_NOTES, GATE_ECE_PACKS, type GateNote, type GatePack } from '../data/gate-test-data';

const KEYS = ['A', 'B', 'C', 'D'] as const;
const DAY = 86_400_000;
const daysAgo = (n: number) => new Date(Date.now() - n * DAY).toISOString();

const PAPERS = [
  { slug: 'gate-cse', label: 'GATE CSE', packs: GATE_CSE_PACKS, notes: GATE_CSE_NOTES },
  { slug: 'gate-ece', label: 'GATE ECE', packs: GATE_ECE_PACKS, notes: GATE_ECE_NOTES },
];

/** Mind maps per paper, built from the chapters' existing topic trees. */
const MIND_MAPS_PER_PAPER = 4;
/** Questions per subject section in the seeded mock (subjects with fewer are left out). */
const MOCK_QUESTIONS_PER_SUBJECT = 2;

// Real, verifiable notices only (GATE 2027 facts from gate2027.iitm.ac.in) plus site features.
type NoticeSeed = Omit<NotificationInput, 'examIds' | 'status'> & { slug: string };
const NOTIFICATIONS: NoticeSeed[] = [
  {
    slug: 'gate-2027-organised-by-iit-madras',
    title: 'GATE 2027 will be organised by IIT Madras',
    summary: 'IIT Madras is the organising institute for GATE 2027. The information brochure and application portal are on the official GATE 2027 website.',
    content: 'IIT Madras is the organising institute for **GATE 2027**.\n\nThe information brochure, the list of exam cities and the allowed two-paper combinations are on the official website. Always use the latest brochure version.',
    category: 'CIRCULAR',
    isImportant: false,
    sourceUrl: 'https://gate2027.iitm.ac.in',
    publishedAt: daysAgo(40),
  },
  {
    slug: 'gate-2027-exam-dates',
    title: 'GATE 2027 exam dates: 6, 7, 13, 14, 20 and 21 February',
    summary: 'GATE 2027 is scheduled over three weekends in February 2027, with results expected around 19 March 2027.',
    content: [
      'GATE 2027 is scheduled on **6, 7, 13, 14, 20 and 21 February 2027**.',
      '',
      '- Each paper is held in one of these sessions; the paper-wise schedule comes with the admit card.',
      '- Results are expected around **19 March 2027**.',
      '',
      'Dates can change — confirm on the official website.',
    ].join('\n'),
    category: 'EXAM_DATES',
    isImportant: true,
    sourceUrl: 'https://gate2027.iitm.ac.in',
    publishedAt: daysAgo(20),
  },
  {
    slug: 'gate-2027-admit-card-expected-january',
    title: 'GATE 2027 admit card expected in early January',
    summary: 'Admit cards are usually released on the GOAPS portal in early January. Check your exam city, centre and session as soon as it is out.',
    content: 'The **GATE 2027 admit card** is expected on the GOAPS portal in early January 2027.\n\nWhen it is out, check your name, photo, paper, exam centre and session, and read the instructions on the back.',
    category: 'ADMIT_CARD',
    isImportant: false,
    sourceUrl: 'https://gate2027.iitm.ac.in',
    publishedAt: daysAgo(5),
  },
  {
    slug: 'gate-marks-calculator-on-syllabuzai',
    title: 'New: GATE marks calculator with negative marking',
    summary: 'Enter your correct and wrong answers by question type and get your raw marks out of 100, with MCQ negative marking applied.',
    content: 'Score any GATE mock in seconds with the new **marks calculator** on the exam pattern page. It applies −1/3 and −2/3 for wrong MCQs and no negative marking for MSQ and NAT.',
    category: 'GENERAL',
    isImportant: false,
    sourceUrl: null,
    publishedAt: daysAgo(0),
  },
];

/** Stable tag for a question, derived from its stem so reordering the data is harmless. */
const seedTag = (stem: string) => `seed:gate:${createHash('md5').update(stem).digest('hex').slice(0, 12)}`;

async function questionExists(tag: string) {
  const [row] = await db
    .select({ id: questions.id })
    .from(questions)
    .where(sql`json_contains(${questions.tags}, ${JSON.stringify(tag)})`)
    .limit(1);
  return !!row;
}

/** subject slug → chapter name → optional topic. Falls back to the chapter if the topic is missing. */
function locate(syllabus: SyllabusNode[], where: { subject: string; chapter: string; topic?: string }) {
  const subject = syllabus.find((s) => s.slug === where.subject);
  const chapter = subject?.children.find((c) => c.nodeType === 'CHAPTER' && c.name === where.chapter);
  if (!subject || !chapter) return null;
  const topic = where.topic ? chapter.children.find((t) => t.name === where.topic) : undefined;
  if (where.topic && !topic) console.warn(`    ! topic "${where.topic}" not under ${where.chapter}; using the chapter`);
  return { subject, chapter, topic };
}

async function seedQuestions(examId: string, label: string, syllabus: SyllabusNode[], packs: GatePack[]) {
  let created = 0;
  let skipped = 0;
  for (const pack of packs) {
    const found = locate(syllabus, pack);
    if (!found) {
      console.warn(`  ! ${pack.subject} › ${pack.chapter}: not in the ${label} syllabus, skipped`);
      continue;
    }
    const target = found.topic ?? found.chapter;
    for (const q of pack.questions) {
      const tag = seedTag(q.stem);
      if (await questionExists(tag)) {
        skipped++;
        continue;
      }
      await questionRepository.bulkCreate(
        [
          {
            stem: q.stem,
            options: q.options.map((text, k) => ({ key: KEYS[k], text, isCorrect: k === q.answer })),
            explanation: q.explanation,
            difficulty: q.difficulty,
            tags: [label, tag],
            nodeIds: [target.id],
            examIds: [examId],
            status: 'PUBLISHED',
          },
        ],
        DEFAULT_CONTENT_AUTHOR_ID,
      );
      created++;
    }
  }
  console.log(`  questions: ${created} created, ${skipped} already there`);
}

async function seedNotes(label: string, syllabus: SyllabusNode[], notes: GateNote[]) {
  for (const note of notes) {
    const slug = slugify(note.title);
    if (await articleRepository.findBySlug(slug)) {
      console.log(`  – note ${slug}: already exists`);
      continue;
    }
    const found = locate(syllabus, note);
    if (!found) {
      console.warn(`  ! note ${slug}: ${note.subject} › ${note.chapter} not found, skipped`);
      continue;
    }
    await articleRepository.create(
      {
        title: note.title,
        slug,
        summary: note.summary,
        body: note.body,
        status: 'PUBLISHED',
        visibility: 'PUBLIC',
        articleType: 'COURSE_CONTENT',
        isFeatured: false,
        ogImage: undefined,
        metaDescription: note.summary.slice(0, 160),
        keywords: [label, found.subject.name, found.chapter.name, ...(found.topic ? [found.topic.name] : [])],
        nodePath: [found.subject.id, found.chapter.id, ...(found.topic ? [found.topic.id] : [])],
      },
      DEFAULT_CONTENT_AUTHOR_ID,
    );
    console.log(`  + note ${slug}`);
  }
}

function toTree(nodes: SyllabusNode[]): MindMapTreeNode[] {
  return nodes.map((n) => ({ id: randomUUID(), label: n.name, description: null, content: null, curriculumNodeId: n.id, children: toTree(n.children) }));
}

function descendantIds(n: SyllabusNode, out = new Set<string>()) {
  for (const c of n.children) {
    out.add(c.id);
    descendantIds(c, out);
  }
  return out;
}

/** Mind maps for the chapters with the richest topic trees (subjects with seeded questions first). */
async function seedMindMaps(examId: string, syllabus: SyllabusNode[], packs: GatePack[]) {
  const existing = new Set((await mindMapRepository.listChapterIds([examId])).map((m) => m.chapterNodeId));
  const seededSubjects = new Set(packs.map((p) => p.subject));
  const chapters = syllabus
    .flatMap((s) => s.children.filter((c) => c.nodeType === 'CHAPTER' && c.children.length >= 2).map((c) => ({ c, priority: seededSubjects.has(s.slug) ? 0 : 1 })))
    .sort((a, b) => a.priority - b.priority || b.c.children.length - a.c.children.length)
    .slice(0, MIND_MAPS_PER_PAPER)
    .map((x) => x.c);

  for (const chapter of chapters) {
    if (existing.has(chapter.id)) {
      console.log(`  – mind map ${chapter.name}: already exists`);
      continue;
    }
    const tree = toTree(chapter.children);
    const nodes = flattenTree(tree);
    const problem = validateFlatTree(nodes, descendantIds(chapter));
    if (problem) {
      console.warn(`  ! mind map ${chapter.name}: ${problem}, skipped`);
      continue;
    }
    const id = await mindMapRepository.create({ examId, chapterNodeId: chapter.id, nodes, createdBy: DEFAULT_CONTENT_AUTHOR_ID });
    const snapshot: MindMapSnapshot = { version: 1, seoTitle: null, seoDescription: null, intro: null, revisionNotes: null, faqs: [], nodes: tree };
    await mindMapRepository.setStatus(id, 'PUBLISHED', DEFAULT_CONTENT_AUTHOR_ID, snapshot);
    console.log(`  + mind map ${chapter.name} (${nodes.length} nodes)`);
  }
}

/** One public GATE-pattern mock, with a section per subject that has enough published questions. */
async function seedMock(examId: string, label: string, syllabus: SyllabusNode[]) {
  const title = `${label} Practice Mock 1`;
  const [existing] = await db.select({ id: assessments.id }).from(assessments).where(and(eq(assessments.examId, examId), eq(assessments.title, title))).limit(1);
  if (existing) {
    console.log(`  – mock "${title}": already exists`);
    return;
  }
  const sections = [];
  for (const subject of syllabus) {
    const available = await questionRepository.listPublished({ examId, nodeId: subject.id });
    if (available.length >= MOCK_QUESTIONS_PER_SUBJECT) {
      sections.push({ title: subject.name, nodeId: subject.id, questionCount: MOCK_QUESTIONS_PER_SUBJECT, marks: 1, negativeMarks: 0.33 });
    }
  }
  if (sections.length === 0) {
    console.warn(`  ! mock: no subject has ${MOCK_QUESTIONS_PER_SUBJECT} published questions, skipped`);
    return;
  }
  const created = await assessmentRepository.createAssessmentWithSections({
    type: 'OFFICIAL',
    title,
    description: `A short ${label} mock across ${sections.length} subjects, marked with GATE negative marking for MCQs.`,
    creatorUserId: DEFAULT_CONTENT_AUTHOR_ID,
    visibility: 'PUBLIC',
    examId,
    sections,
    durationSeconds: sections.length * MOCK_QUESTIONS_PER_SUBJECT * 3 * 60,
    studentInstructions: 'Each question carries 1 mark; a wrong answer costs 1/3 mark. Unanswered questions score zero.',
    tags: [label, 'seed:gate'],
  });
  await db.insert(assessmentAccess).values({ id: randomUUID(), assessmentId: created!.assessment.id, accessType: 'PUBLIC' });
  console.log(`  + mock "${title}" (${sections.length} sections)`);
}

async function seedNotifications(examIds: string[]) {
  for (const { slug, ...n } of NOTIFICATIONS) {
    const [existing] = await db.select({ id: examNotifications.id }).from(examNotifications).where(eq(examNotifications.slug, slug)).limit(1);
    if (existing) {
      console.log(`  – notice ${slug}: already exists`);
      continue;
    }
    await notificationRepository.create({ ...n, slug, status: 'PUBLISHED', examIds }, DEFAULT_CONTENT_AUTHOR_ID);
    console.log(`  + notice ${slug}`);
  }
}

runSeed(async () => {
  const examIds: string[] = [];
  for (const paper of PAPERS) {
    const exam = await taxonomyRepository.findExamBySlug(paper.slug);
    if (!exam) {
      console.warn(`! ${paper.slug} not found — run npm run seed:${paper.slug} first. Skipped.`);
      continue;
    }
    examIds.push(exam.id);
    console.log(`\n${paper.label}`);
    let syllabus = await taxonomyRepository.getSyllabusTree(exam.id);
    await seedQuestions(exam.id, paper.label, syllabus, paper.packs);
    await seedNotes(paper.label, syllabus, paper.notes);
    syllabus = await taxonomyRepository.getSyllabusTree(exam.id);
    await seedMindMaps(exam.id, syllabus, paper.packs);
    await seedMock(exam.id, paper.label, syllabus);
  }
  if (examIds.length) {
    console.log('\nNotifications (all GATE papers)');
    await seedNotifications(examIds);
  }
});

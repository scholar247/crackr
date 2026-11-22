/**
 * CBSE Class 10 practice content: five MCQs and one study note for every topic (or for the
 * chapter itself when it has no topics), so practice, notes, subject and chapter pages all
 * have real content. Data: scripts/seed/data/cbse-10-practice/*.
 *
 * Run: npm run seed:cbse-10-practice
 *
 * - MCQs are published, tagged to the topic (ancestors — chapter, subject — follow
 *   automatically) and to the Class 10 exam. Each carries a stable seed tag, so re-running
 *   skips questions that already exist.
 * - Notes are published COURSE_CONTENT articles on the exact subject → chapter → topic chain;
 *   an existing slug is skipped, so edits made in the admin are never overwritten.
 */
import { sql } from 'drizzle-orm';
import { db } from '@/server/db/client';
import { questions } from '@/server/db/schema';
import { taxonomyRepository, type SyllabusNode } from '@/server/repositories/taxonomy.repository';
import { questionRepository } from '@/server/repositories/question.repository';
import { articleRepository } from '@/server/repositories/article.repository';
import { DEFAULT_CONTENT_AUTHOR_ID } from '@/server/auth/require-auth';
import { slugify } from '@/lib/utils';
import { runSeed } from '../lib/upsert';
import { SCIENCE } from '../data/cbse-10-practice/science';
import { MATHS } from '../data/cbse-10-practice/maths';
import { ENGLISH_SST } from '../data/cbse-10-practice/english-sst';
import type { PracticePack } from '../data/cbse-10-practice/types';

const EXAM_SLUG = 'cbse-class-10-board';
const PACKS: PracticePack[] = [...SCIENCE, ...MATHS, ...ENGLISH_SST];
const KEYS = ['A', 'B', 'C', 'D'] as const;

/** Stable per-question tag (≤ 40 chars) used to make re-runs idempotent. */
const seedTag = (node: SyllabusNode, i: number) => `seed:c10:${node.slug.slice(0, 26)}:${i}`;

async function questionExists(tag: string) {
  const [row] = await db
    .select({ id: questions.id })
    .from(questions)
    // The candidate must be a JSON document: the tag as a JSON string literal ("seed:…").
    .where(sql`json_contains(${questions.tags}, ${JSON.stringify(tag)})`)
    .limit(1);
  return !!row;
}

runSeed(async () => {
  const exam = await taxonomyRepository.findExamBySlug(EXAM_SLUG);
  if (!exam) throw new Error(`Exam ${EXAM_SLUG} not found — run npm run seed:cbse-10 first`);
  const syllabus = await taxonomyRepository.getSyllabusTree(exam.id);

  let mcqsCreated = 0;
  let mcqsSkipped = 0;
  let notesCreated = 0;
  let notesSkipped = 0;

  for (const pack of PACKS) {
    const label = `${pack.chapter}${pack.topic ? ` › ${pack.topic}` : ''}`;
    const subject = syllabus.find((s) => s.slug === pack.subject);
    const chapter = subject?.children.find((c) => c.nodeType === 'CHAPTER' && c.name === pack.chapter);
    const topic = pack.topic ? chapter?.children.find((t) => t.name === pack.topic) : undefined;
    if (!subject || !chapter || (pack.topic && !topic)) {
      console.warn(`  ! ${label}: not found in the ${EXAM_SLUG} syllabus, skipped`);
      continue;
    }
    if (pack.mcqs.length !== 5) throw new Error(`${label}: expected 5 MCQs, found ${pack.mcqs.length}`);
    const target = topic ?? chapter;

    // ── MCQs ──
    for (const [i, m] of pack.mcqs.entries()) {
      const tag = seedTag(target, i + 1);
      if (await questionExists(tag)) {
        mcqsSkipped++;
        continue;
      }
      await questionRepository.bulkCreate(
        [
          {
            stem: m.stem,
            options: m.options.map((text, k) => ({ key: KEYS[k], text, isCorrect: k === m.answer })),
            explanation: m.explanation,
            difficulty: m.difficulty,
            tags: ['CBSE Class 10', tag],
            nodeIds: [target.id],
            examIds: [exam.id],
            status: 'PUBLISHED',
          },
        ],
        DEFAULT_CONTENT_AUTHOR_ID,
      );
      mcqsCreated++;
    }

    // ── Note ──
    const slug = slugify(pack.note.title);
    if (await articleRepository.findBySlug(slug)) {
      notesSkipped++;
    } else {
      await articleRepository.create(
        {
          title: pack.note.title,
          slug,
          summary: pack.note.summary,
          body: pack.note.body,
          status: 'PUBLISHED',
          visibility: 'PUBLIC',
          articleType: 'COURSE_CONTENT',
          isFeatured: false,
          ogImage: undefined,
          metaDescription: pack.note.summary.slice(0, 160),
          keywords: ['CBSE Class 10', subject.name.replace(/\s*\(Class 10\)$/, ''), pack.chapter, ...(pack.topic ? [pack.topic.replace(/\s*\([^)]*\)$/, '')] : [])].slice(0, 20),
          // The exact chain, so shared curriculum nodes attach under Class 10.
          nodePath: [subject.id, chapter.id, ...(topic ? [topic.id] : [])],
        },
        DEFAULT_CONTENT_AUTHOR_ID,
      );
      notesCreated++;
    }
    console.log(`  ✓ ${label}`);
  }

  console.log(`\nDone: ${mcqsCreated} MCQs created (${mcqsSkipped} already there), ${notesCreated} notes created (${notesSkipped} already there).`);
});

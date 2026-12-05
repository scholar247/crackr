import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, FileStack, FileText, Layers, ListChecks, Network, Sparkles, Target } from 'lucide-react';
import type { ExamSubpage } from '@/components/exam-landing/registry';
import type { CbseBoard } from '@/content/exams/cbse/types';
import type { LandingExam, LandingSubject, CbseHubData } from '@/server/services/exam-landing/cbse';
import { getCbseHubData } from '@/server/services/exam-landing/cbse';
import { loadChapterMindMap } from '@/server/services/mind-maps';
import { articleRepository } from '@/server/repositories/article.repository';
import { questionRepository, type PublishedPyq } from '@/server/repositories/question.repository';
import { askedInSentence } from '@/lib/pyq';
import { PyqSection } from '../pyq-section';
import { NotesGrid } from '../study-notes';
import { PageSection } from '@/components/exam-landing/shared/exam-page-shell';
import { FaqSection } from '@/components/exam-landing/shared/faq-section';
import { JsonLd } from '@/components/exam-landing/shared/json-ld';
import { MindMapMarkdown } from '@/components/mind-map/markdown';
import { isIndexableChapter, isReservedSegment } from '@/lib/cbse-hubs';
import { MIND_MAP_ANCHOR, mindMapFocusHref, subjectSegment, type MindMapTreeNode } from '@/lib/mind-maps';
import { samplePapersPath } from '@/lib/sample-papers';
import { cn } from '@/lib/utils';
import { CbsePageShell } from '../page-shell';
import { boardPaperPeriod, boardPaperWords, cbsePath } from '../paths';
import { absoluteUrl, cbseMeta, collectionPageJsonLd } from '../seo';
import { SubjectIcon, subjectTone } from '../subject-icon';

// Subject and chapter hub pages:
//   /exams/<exam>/<subject>            — everything for one subject
//   /exams/<exam>/<subject>/<chapter>  — everything for one chapter, with all its topics
// Built only from real data (syllabus, mind maps, counts, sample papers, paper pattern);
// chapters without content of their own are noindex (see isIndexableChapter).

const listFormat = new Intl.ListFormat('en', { style: 'long', type: 'conjunction' });
const plural = (n: number, noun: string) => `${n.toLocaleString('en-IN')} ${noun}${n === 1 ? '' : 's'}`;
const clip = (s: string, max: number) => (s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s);

function findSubject(data: CbseHubData, segment: string) {
  return data.subjects.find((s) => subjectSegment(s.slug) === segment && s.chapters.length > 0) ?? null;
}

/**
 * This subject's papers (paper subjects can be "mathematics-standard", "english-core"…). An
 * exam with one paper for everything (GATE) lists every paper, since each covers every subject.
 */
function subjectPapers(board: CbseBoard, data: CbseHubData, subject: LandingSubject) {
  if (board.hidePyqs) return [];
  if (board.examPattern) return data.samplePapers;
  const seg = subjectSegment(subject.slug);
  return data.samplePapers.filter((p) => p.subjectSlug === seg || p.subjectSlug.startsWith(`${seg}-`));
}

function chapterIndexable(c: LandingSubject['chapters'][number]) {
  return isIndexableChapter({ hasMindMap: !!c.mindMapHref, questionCount: c.questionCount, articleCount: c.articleCount, topicCount: c.topics.length });
}

/** Leaf facts under a mind-map topic, highlighted points first. */
function keyPoints(node: MindMapTreeNode, max: number): MindMapTreeNode[] {
  const leaves: MindMapTreeNode[] = [];
  const walk = (n: MindMapTreeNode) => {
    for (const c of n.children) {
      if (c.children.length === 0 && !c.style?.heading) leaves.push(c);
      else walk(c);
    }
  };
  walk(node);
  return [...leaves].sort((a, b) => Number(!!b.style?.highlight) - Number(!!a.style?.highlight)).slice(0, max);
}

function ogImage(kind: 'subject' | 'chapter', title: string, eyebrow: string, topics: string[]) {
  return { url: `/api/og/mind-map?${new URLSearchParams({ kind, chapter: title, eyebrow, topics: topics.slice(0, 6).join('|') })}`, alt: `${title} — ${eyebrow}` };
}

// ═══════════════════════════════ Notes (blogs) ═══════════════════════════════

type NoteItem = { id: number; slug: string; title: string; summary: string | null; ogImage: string | null; body: string };
interface NotesBlock {
  scope: 'chapter' | 'subject' | 'exam' | 'none';
  items: NoteItem[];
}

/**
 * Notes for a hub page, filtered the same way as the notes section: by curriculum node
 * (articles tagged to a chapter are tagged to its subject too). Tries each scope in order —
 * e.g. chapter → subject → the whole class — so the page shows the most specific notes that
 * exist, and says which they are.
 */
async function loadNotes(exam: LandingExam, scopes: { scope: 'chapter' | 'subject'; nodeId: string }[]): Promise<NotesBlock> {
  for (const { scope, nodeId } of scopes) {
    const { items } = await articleRepository.listPublishedPage({ examId: exam.id, nodeId, pageSize: 6 });
    if (items.length > 0) return { scope, items };
  }
  const latest = await articleRepository.findPublishedByExam(exam.id, 3);
  return latest.length > 0 ? { scope: 'exam', items: latest } : { scope: 'none', items: [] };
}

function NotesSection({ board, notes, names, hrefs, practiceHref }: { board: CbseBoard; notes: NotesBlock; names: { chapter?: string; subject: string }; hrefs: { chapter?: string; subject: string }; practiceHref: string }) {
  const c = board.shortLabel;
  const heading =
    notes.scope === 'chapter'
      ? { title: `${names.chapter} notes`, description: `Notes and articles for ${names.chapter}.`, href: hrefs.chapter!, link: `All ${names.chapter} notes` }
      : notes.scope === 'subject'
        ? { title: names.chapter ? `More ${c} ${names.subject} notes` : `${c} ${names.subject} notes`, description: names.chapter ? `No notes for ${names.chapter} yet — here are the latest ${names.subject} notes.` : `Notes and articles for ${c} ${names.subject}.`, href: hrefs.subject, link: `All ${names.subject} notes` }
        : { title: `Latest ${c} notes`, description: notes.scope === 'exam' ? `No ${names.chapter ?? names.subject} notes yet — here are the latest ${c} notes.` : undefined, href: cbsePath(board.examSlug, 'notes'), link: `All ${c} notes` };

  return (
    <PageSection
      id="notes"
      title={heading.title}
      description={heading.description}
      action={
        notes.items.length > 0 && (
          <Link href={heading.href} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            {heading.link} <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        )
      }
    >
      <NotesGrid articles={notes.items} classLabel={c} practiceHref={practiceHref} />
    </PageSection>
  );
}

// ═══════════════════════════════ Subject page ═══════════════════════════════

function SubjectPage({ board, data, subject, notes }: { board: CbseBoard; data: CbseHubData; subject: LandingSubject; notes: NotesBlock }) {
  const slug = board.examSlug;
  const c = board.shortLabel;
  const tone = subjectTone(subject.key);
  const papers = subjectPapers(board, data, subject);
  const pattern = subject.key ? board.patterns?.[subject.key] : undefined;
  const w = boardPaperWords(board);
  const q = board.copy.questionNoun;
  const qUnit = q === 'MCQs' ? 'MCQ' : 'question';
  const topicTotal = subject.chapters.reduce((n, ch) => n + ch.topics.length, 0);
  const siblings = data.subjects.filter((s) => s.id !== subject.id && s.chapters.length > 0);
  const title = `${board.label} ${subject.name}`;

  const faqs = [
    {
      question: `How many chapters are there in ${board.label} ${subject.name}?`,
      answer: `${board.label} ${subject.name} has ${plural(subject.chapters.length, 'chapter')}: ${listFormat.format(subject.chapters.map((ch) => ch.name))}.`,
    },
    pattern && {
      question: `What is the ${c} ${subject.name} paper pattern?`,
      answer: `The ${subject.name} board paper is ${pattern.theoryMarks} marks (${pattern.durationHours} hours), with ${pattern.internalMarks} marks of ${pattern.internalLabel}. It has ${plural(pattern.sections.length, 'section')}: ${listFormat.format(pattern.sections.map((s) => `${s.name} (${s.marks} marks)`))}.`,
    },
    board.examPattern && {
      question: `How is ${subject.name} examined in ${board.label}?`,
      answer: `${board.label} is a single ${board.examPattern.durationHours}-hour paper of ${board.examPattern.totalQuestions} questions. ${subject.name} questions sit in the ${board.examPattern.sections[board.examPattern.sections.length - 1].name} section, as 1-mark and 2-mark MCQ, MSQ and numerical answer questions; only wrong MCQs lose marks.`,
    },
    subject.mindMapCount > 0 && {
      question: `Are there mind maps for ${c} ${subject.name}?`,
      answer: `Yes — ${plural(subject.mindMapCount, 'chapter')} of ${c} ${subject.name} have interactive mind maps with a quiz mode and flashcards for quick revision.`,
    },
    papers.length > 0 &&
      (board.examPattern
        ? {
            question: `Where can I find ${board.label} previous year papers?`,
            answer: `Official ${board.label} question papers with answer keys are available to read online for ${listFormat.format([...new Set(papers.map((p) => boardPaperPeriod(board, p.year)))])}. Every paper includes ${subject.name} questions.`,
          }
        : {
            question: `Where can I find ${c} ${subject.name} sample papers?`,
            answer: `Official CBSE ${subject.name} sample papers with marking schemes are available to read online for ${listFormat.format([...new Set(papers.map((p) => boardPaperPeriod(board, p.year)))])}.`,
          }),
  ].filter((f): f is { question: string; answer: string } => !!f);

  return (
    <CbsePageShell
      board={board}
      crumbs={[{ label: subject.name }]}
      eyebrow={`${board.eyebrow} · ${board.sessionLabel}`}
      title={title}
      intro={
        <>
          All {plural(subject.chapters.length, 'chapter')}
          {topicTotal > 0 ? ` and ${plural(topicTotal, 'topic')}` : ''} of {c} {subject.name} in one place — with
          {subject.mindMapCount > 0 ? ` interactive mind maps for ${plural(subject.mindMapCount, 'chapter')},` : ''} practice questions
          {papers.length > 0 ? `, official ${w.Papers.toLowerCase()}` : ''} and the {board.copy.patternLabel.toLowerCase()}.
        </>
      }
      actions={
        <nav aria-label={`${subject.name} resources`} className="flex flex-wrap gap-2">
          <QuickLink href={subject.questionCount > 0 ? subject.practiceHref : data.links.practice} icon={<Target className="h-4 w-4" />} label={subject.questionCount > 0 ? `Practise ${plural(subject.questionCount, qUnit)}` : `Practise ${q}`} primary />
          {subject.mindMapCount > 0 && <QuickLink href={subject.mindMapsHref} icon={<Network className="h-4 w-4" />} label="Mind maps" />}
          {papers.length > 0 && <QuickLink href="#sample-papers" icon={<FileStack className="h-4 w-4" />} label={w.short} />}
          {pattern && <QuickLink href="#pattern" icon={<FileText className="h-4 w-4" />} label="Paper pattern" />}
          {board.examPattern && <QuickLink href={cbsePath(slug, 'paper-pattern')} icon={<FileText className="h-4 w-4" />} label={board.copy.patternLabel} />}
          {subject.articleCount > 0 && <QuickLink href={subject.notesHref} icon={<BookOpen className="h-4 w-4" />} label="Notes" />}
        </nav>
      }
      aside={
        <div className={cn('relative w-full overflow-hidden rounded-2xl bg-gradient-to-br p-5 text-white shadow-xl lg:w-72', tone.gradient)}>
          {/* Decorative watermark, kept clear of the numbers. */}
          <span aria-hidden className="pointer-events-none absolute -top-5 -right-5 opacity-15">
            <SubjectIcon subjectKey={subject.key} className="h-24 w-24" />
          </span>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
            <SubjectIcon subjectKey={subject.key} className="h-5 w-5" />
          </span>
          <dl className="relative mt-4 grid grid-cols-2 gap-x-3 gap-y-4">
            {[
              [subject.chapters.length, 'Chapters'],
              [topicTotal, 'Topics'],
              [subject.mindMapCount, 'Mind maps'],
              [subject.pyqCount, 'PYQs'],
              [papers.length, w.short],
            ]
              .filter(([n]) => (n as number) > 0)
              .map(([n, label]) => (
                <div key={label as string}>
                  <dd className="text-2xl font-extrabold tabular-nums">{n}</dd>
                  <dt className="text-xs text-white/80">{label}</dt>
                </div>
              ))}
          </dl>
        </div>
      }
    >
      <PageSection id="chapters" title={`${c} ${subject.name} chapters`} description="Open a chapter for all its topics, key points, mind map and practice.">
        <ol className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {subject.chapters.map((ch, i) => (
            <li key={ch.id} className="min-w-0">
              <article className="group relative flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg">
                <div className="flex items-start gap-3">
                  <span className={cn('flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white shadow', tone.gradient)}>{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-foreground group-hover:text-primary">
                      {/* The whole card opens the chapter page. */}
                      <Link href={ch.hubHref} className="after:absolute after:inset-0 after:rounded-2xl">
                        {ch.name}
                      </Link>
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {[ch.topics.length > 0 && plural(ch.topics.length, 'topic'), ch.questionCount > 0 && plural(ch.questionCount, qUnit), ch.pyqCount > 0 && `${ch.pyqCount} PYQ${ch.pyqCount === 1 ? '' : 's'}`, ch.mindMapHref && 'mind map', ch.articleCount > 0 && 'notes']
                        .filter(Boolean)
                        .join(' · ') || 'Topics being added'}
                    </p>
                    {ch.pyqYears.length > 0 && <p className="mt-0.5 text-xs font-medium text-primary">{askedInSentence(ch.pyqYears, 3)}</p>}
                  </div>
                </div>
                {ch.topics.length > 0 && (
                  <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${ch.name} topics`}>
                    {ch.topics.slice(0, 4).map((t) => (
                      <li key={t.id} className={cn('max-w-full truncate rounded-full px-2.5 py-0.5 text-xs', tone.soft)}>
                        {t.name.replace(/\s*\((?:[^)]*)\)$/, '')}
                      </li>
                    ))}
                    {ch.topics.length > 4 && <li className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">+{ch.topics.length - 4} more</li>}
                  </ul>
                )}
                <div className="relative z-10 mt-auto flex flex-wrap gap-2 pt-4">
                  {ch.mindMapHref && (
                    <Link href={`${ch.mindMapHref}#${MIND_MAP_ANCHOR}`} className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/15">
                      <Network className="h-3.5 w-3.5" /> Mind map
                    </Link>
                  )}
                  {ch.questionCount > 0 && (
                    <Link href={ch.practiceHref} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-primary/40">
                      <Target className="h-3.5 w-3.5" /> Practise
                    </Link>
                  )}
                  <span className="ml-auto inline-flex items-center gap-1 self-center text-xs font-semibold text-primary">
                    Open <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </PageSection>

      {!board.hidePyqs && <SamplePapersSection board={board} subject={subject} papers={papers} />}

      <NotesSection board={board} notes={notes} names={{ subject: subject.name }} hrefs={{ subject: subject.notesHref }} practiceHref={subject.questionCount > 0 ? subject.practiceHref : data.links.practice} />

      {pattern && (
        <PageSection
          id="pattern"
          title={`${c} ${subject.name} paper pattern`}
          description={`${pattern.theoryMarks}-mark board paper · ${pattern.durationHours} hours · ${pattern.internalMarks} marks ${pattern.internalLabel}`}
          action={
            <Link href={`${cbsePath(slug, 'paper-pattern')}#pattern-${subject.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
              Full paper pattern <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          }
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-muted/50 text-left text-xs tracking-wide text-muted-foreground uppercase">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Section</th>
                  <th className="px-4 py-2.5 font-semibold">Question type</th>
                  <th className="px-4 py-2.5 text-right font-semibold">Marks</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pattern.sections.map((s) => (
                  <tr key={s.name}>
                    <td className="px-4 py-2.5 font-medium text-foreground">{s.name}</td>
                    <td className="px-4 py-2.5 text-muted-foreground">{s.questionType}</td>
                    <td className="px-4 py-2.5 text-right font-semibold text-foreground tabular-nums">{s.marks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PageSection>
      )}

      {siblings.length > 0 && (
        <PageSection id="other-subjects" title={`Other ${c} subjects`}>
          <ul className="flex flex-wrap gap-2">
            {siblings.map((s) => (
              <li key={s.id}>
                <Link href={s.hubHref} className={cn('inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition hover:brightness-110', subjectTone(s.key).soft)}>
                  <SubjectIcon subjectKey={s.key} /> {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </PageSection>
      )}

      <FaqSection inline title={`${c} ${subject.name}: common questions`} faqs={faqs} />
      <JsonLd
        data={collectionPageJsonLd({
          path: subject.hubHref,
          name: `${title} chapters`,
          description: `All chapters of ${title} with topics, mind maps and practice.`,
          items: subject.chapters.map((ch) => ({ name: `${title} — ${ch.name}`, path: ch.hubHref })),
        })}
      />
    </CbsePageShell>
  );
}

/**
 * The subject's official papers (CBSE sample papers, or every GATE paper), newest first. Each card opens the paper
 * reader (paper + marking scheme); variants such as Mathematics Standard / Basic appear as
 * separate cards. With none published yet it says so and links to all papers.
 */
function SamplePapersSection({ board, subject, papers }: { board: CbseBoard; subject: LandingSubject; papers: ReturnType<typeof subjectPapers> }) {
  const slug = board.examSlug;
  const c = board.shortLabel;
  const sessions = [...new Set(papers.map((p) => p.year))];
  const w = boardPaperWords(board);
  const wholeExam = !!board.examPattern;

  return (
    <PageSection
      id="sample-papers"
      title={wholeExam ? `${c} ${w.Papers.toLowerCase()}` : `${c} ${subject.name} sample papers`}
      description={
        wholeExam
          ? `Every ${board.label} paper has ${subject.name} questions. Read past papers online, then check your answers against the ${w.scheme}.`
          : 'Official CBSE sample question papers with marking schemes — read online, then check your answers.'
      }
      action={
        <Link href={samplePapersPath(slug)} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          All {c} {w.Papers.toLowerCase()} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      {papers.length === 0 ? (
        <div className="flex flex-col items-start gap-3 rounded-2xl border border-dashed border-border p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            {wholeExam ? `${board.label} ${w.Papers.toLowerCase()} will appear here as they are added.` : `${subject.name} sample papers for this session will appear here as soon as CBSE releases them.`}
          </p>
          <Link href={samplePapersPath(slug)} className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-primary/40">
            <FileStack className="h-4 w-4" /> Browse all papers
          </Link>
        </div>
      ) : (
        <div className="space-y-5">
          {sessions.map((year, i) => (
            <div key={year}>
              <p className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-foreground">
                {wholeExam ? board.label : 'Session'} {boardPaperPeriod(board, year)}
                {i === 0 && <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold tracking-wide text-emerald-700 uppercase dark:text-emerald-300">Latest</span>}
              </p>
              <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {papers
                  .filter((p) => p.year === year)
                  .map((p) => (
                    <li key={p.id} className="min-w-0">
                      <Link
                        href={samplePapersPath(slug, p.year, p.subjectSlug)}
                        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-sky-500/40 hover:shadow-lg"
                      >
                        <span aria-hidden className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-sky-500/10 blur-2xl transition-opacity group-hover:opacity-100" />
                        <span className="flex items-start gap-3">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md">
                            <FileStack className="h-5 w-5" />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-semibold text-foreground group-hover:text-primary">{p.subject}</span>
                            <span className="block text-xs text-muted-foreground">
                              {wholeExam ? `${board.label} question paper` : 'CBSE sample paper'} · {boardPaperPeriod(board, p.year)}
                            </span>
                          </span>
                        </span>
                        <span className="mt-3 flex flex-wrap gap-1.5">
                          <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">Question paper</span>
                          {p.hasMarkingScheme && <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">{w.Scheme.charAt(0) + w.Scheme.slice(1).toLowerCase()}</span>}
                        </span>
                        <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-primary">
                          Read paper <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </PageSection>
  );
}

function QuickLink({ href, icon, label, primary }: { href: string; icon: React.ReactNode; label: string; primary?: boolean }) {
  return (
    <Link
      href={href}
      className={cn(
        'inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-semibold transition hover:-translate-y-0.5',
        primary ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20 hover:bg-primary/90' : 'border border-border bg-card text-foreground hover:border-primary/40 hover:text-primary',
      )}
    >
      {icon}
      {label}
    </Link>
  );
}

// ═══════════════════════════════ Chapter page ═══════════════════════════════

type ChapterMap = Awaited<ReturnType<typeof loadChapterMindMap>>;

function ChapterPage({
  board,
  data,
  subject,
  chapterSlug,
  map,
  notes,
  pyqs,
}: {
  board: CbseBoard;
  data: CbseHubData;
  subject: LandingSubject;
  chapterSlug: string;
  map: ChapterMap;
  notes: NotesBlock;
  pyqs: PublishedPyq[];
}) {
  const slug = board.examSlug;
  const c = board.shortLabel;
  const tone = subjectTone(subject.key);
  const index = subject.chapters.findIndex((ch) => ch.slug === chapterSlug);
  const chapter = subject.chapters[index];
  const prev = index > 0 ? subject.chapters[index - 1] : null;
  const next = index < subject.chapters.length - 1 ? subject.chapters[index + 1] : null;
  const papers = subjectPapers(board, data, subject);
  const w = boardPaperWords(board);
  const q = board.copy.questionNoun;
  const qUnit = q === 'MCQs' ? 'MCQ' : 'question';
  const mapNodes = map?.snapshot.nodes ?? [];

  // Topics: the curriculum's when it has them (they deep-link into the map); otherwise the
  // mind map's own main branches.
  const topics =
    chapter.topics.length > 0
      ? chapter.topics.map((t) => ({ id: t.id, name: t.name.replace(/\s*\((?:[^)]*)\)$/, ''), subtopics: t.subtopics, focusHref: chapter.mindMapHref ? mindMapFocusHref(chapter.mindMapHref, t.slug) : null, practiceHref: t.questionCount > 0 ? t.practiceHref : null, questions: t.questionCount }))
      : mapNodes.map((n) => ({ id: n.id, name: n.label, subtopics: n.children.map((ch) => ch.label), focusHref: null, practiceHref: null, questions: 0 }));
  const points = mapNodes.map((n) => ({ topic: n.label, items: keyPoints(n, 4) })).filter((g) => g.items.length > 0);
  const title = `${board.label} ${subject.name} ${chapter.name}`;

  const faqs = [
    topics.length > 0 && {
      question: `What topics are in ${c} ${subject.name} ${chapter.name}?`,
      answer: `${chapter.name} covers ${plural(topics.length, 'topic')}: ${listFormat.format(topics.map((t) => t.name))}.`,
    },
    chapter.pyqYears.length > 0 && {
      question: `Has ${chapter.name} been asked in previous ${c} papers?`,
      answer: `Yes. ${askedInSentence(chapter.pyqYears, 6)}, with ${plural(chapter.pyqCount, 'question')} in all. Practise them on their own from this page.`,
    },
    chapter.mindMapHref && {
      question: `Is there a mind map for ${chapter.name}?`,
      answer: `Yes — the interactive ${chapter.name} mind map lays out every topic and key point. Open one topic at a time, use Quiz me to test your recall, or revise with flashcards.`,
    },
    {
      question: `How should I revise ${chapter.name} for the ${c} ${board.copy.examNoun.replace(/^GATE /, '')}?`,
      answer: `Go through the topics in order, then revise the key points${chapter.mindMapHref ? ' on the mind map' : ''}. ${chapter.questionCount > 0 ? `Practise the ${plural(chapter.questionCount, qUnit)} for this chapter` : `Practise ${subject.name} questions`}${papers.length ? ` and finish with ${w.short.toLowerCase()}` : ''}.`,
    },
  ].filter((f): f is { question: string; answer: string } => !!f);

  return (
    <CbsePageShell
      board={board}
      crumbs={[{ label: subject.name, href: subject.hubHref }, { label: chapter.name }]}
      eyebrow={`${board.eyebrow} · ${subject.name} · Chapter ${index + 1}`}
      title={`${chapter.name} — ${c} ${subject.name}`}
      intro={
        topics.length > 0
          ? `${chapter.name} has ${plural(topics.length, 'topic')} — ${listFormat.format(topics.slice(0, 5).map((t) => t.name))}${topics.length > 5 ? ' and more' : ''}. Learn each topic, revise the key points and practise.`
          : `Everything for ${chapter.name} in ${c} ${subject.name}: topics, key points and practice.`
      }
      aside={
        <div className="flex w-full flex-col gap-2 lg:w-72">
          {chapter.mindMapHref && (
            <Link href={`${chapter.mindMapHref}#${MIND_MAP_ANCHOR}`} className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 p-5 text-white shadow-xl transition hover:-translate-y-0.5">
              <span aria-hidden className="pointer-events-none absolute -right-4 -bottom-6 opacity-20">
                <Network className="h-28 w-28" />
              </span>
              <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase">
                <Sparkles className="h-3.5 w-3.5" /> Interactive
              </span>
              <span className="mt-2 block text-lg leading-tight font-bold">Open the {chapter.name} mind map</span>
              <span className="mt-1 block text-xs text-white/80">Quiz me · flashcards · {plural(chapter.mindMapTopics, 'topic')}</span>
              <ArrowRight className="mt-3 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
          <Link
            href={chapter.questionCount > 0 ? chapter.practiceHref : subject.questionCount > 0 ? subject.practiceHref : data.links.practice}
            className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-primary/30 hover:shadow-md"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Target className="h-5 w-5" />
            </span>
            <span className="text-sm">
              <span className="block font-semibold text-foreground">{chapter.questionCount > 0 ? `Practise ${plural(chapter.questionCount, qUnit)}` : `Practise ${subject.name} ${q}`}</span>
              <span className="block text-xs text-muted-foreground">With worked solutions</span>
            </span>
          </Link>
        </div>
      }
    >
      {topics.length > 0 && (
        <PageSection id="topics" title={`Topics in ${chapter.name}`} description={`${plural(topics.length, 'topic')}, in textbook order.`}>
          <ol className="space-y-3">
            {topics.map((t, i) => (
              <li key={t.id} className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-primary/25 sm:gap-4 sm:p-5">
                <span className={cn('flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br text-sm font-bold text-white shadow-sm', tone.gradient)}>{i + 1}</span>
                <div className="min-w-0 flex-1 sm:flex sm:items-start sm:gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="pt-1 leading-snug font-semibold text-foreground">{t.name}</h3>
                  {t.subtopics.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={`${t.name} subtopics`}>
                      {t.subtopics.slice(0, 8).map((s, j) => (
                        <li key={j} className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                          {clip(s.replace(/\s*\((?:[^)]*)\)$/, ''), 70)}
                        </li>
                      ))}
                      {t.subtopics.length > 8 && <li className="px-1 text-xs text-muted-foreground">+{t.subtopics.length - 8} more</li>}
                    </ul>
                  )}
                </div>
                <div className="mt-3 flex shrink-0 flex-wrap gap-2 sm:mt-0">
                  {t.focusHref && (
                    <Link href={t.focusHref} className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary hover:bg-primary/15" aria-label={`${t.name} in the mind map`}>
                      <Network className="h-3.5 w-3.5" /> In the mind map
                    </Link>
                  )}
                  {t.practiceHref && (
                    <Link href={t.practiceHref} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-primary/40" aria-label={`Practise ${t.name}`}>
                      <Target className="h-3.5 w-3.5" /> {t.questions} {q}
                    </Link>
                  )}
                </div>
                </div>
              </li>
            ))}
          </ol>
        </PageSection>
      )}

      <PyqSection
        examSlug={slug}
        examLabel={board.label}
        chapterName={chapter.name}
        count={board.hidePyqs ? 0 : chapter.pyqCount}
        years={chapter.pyqYears}
        pyqs={pyqs}
        practiceHref={chapter.pyqPracticeHref}
      />

      {points.length > 0 && (
        <PageSection
          id="key-points"
          title={`${chapter.name}: key points to remember`}
          description="The most important facts from each topic — quick revision before a test."
          action={
            chapter.mindMapHref && (
              <Link href={`${chapter.mindMapHref}#${MIND_MAP_ANCHOR}`} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                See all on the mind map <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )
          }
        >
          <div className="grid grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-2">
            {points.map((g) => (
              <section key={g.topic} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="flex items-center gap-2 font-semibold text-foreground">
                  <Layers className="h-4 w-4 text-primary" aria-hidden /> {g.topic}
                </h3>
                <ul className="mt-3 space-y-2">
                  {g.items.map((p) => (
                    <li key={p.id} className="flex gap-2 text-sm text-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" aria-hidden />
                      <span className={cn(p.style?.highlight && 'font-semibold')}>{p.label}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </PageSection>
      )}

      {map?.snapshot.revisionNotes && (
        <PageSection id="revision" title={`${chapter.name}: quick revision`}>
          <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
            <MindMapMarkdown markdown={map.snapshot.revisionNotes} />
          </div>
        </PageSection>
      )}

      <NotesSection
        board={board}
        notes={notes}
        names={{ chapter: chapter.name, subject: subject.name }}
        hrefs={{ chapter: chapter.notesHref, subject: subject.notesHref }}
        practiceHref={chapter.questionCount > 0 ? chapter.practiceHref : subject.questionCount > 0 ? subject.practiceHref : data.links.practice}
      />

      <PageSection id="study" title={`Study ${chapter.name}`}>
        <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            chapter.mindMapHref && { href: `${chapter.mindMapHref}#${MIND_MAP_ANCHOR}`, icon: <Network className="h-5 w-5" />, title: 'Mind map', text: 'Explore, quiz yourself, flashcards', gradient: 'from-violet-500 to-fuchsia-600' },
            {
              href: chapter.questionCount > 0 ? chapter.practiceHref : subject.questionCount > 0 ? subject.practiceHref : data.links.practice,
              icon: <Target className="h-5 w-5" />,
              title: `Practice ${q}`,
              text: chapter.questionCount > 0 ? plural(chapter.questionCount, 'question') : `${subject.name} questions`,
              gradient: 'from-emerald-500 to-teal-600',
            },
            chapter.articleCount > 0 && { href: chapter.notesHref, icon: <BookOpen className="h-5 w-5" />, title: 'Notes', text: plural(chapter.articleCount, 'note'), gradient: 'from-teal-500 to-cyan-600' },
            papers[0] && { href: samplePapersPath(slug, papers[0].year, papers[0].subjectSlug), icon: <FileStack className="h-5 w-5" />, title: board.examPattern ? 'Past paper' : 'Sample paper', text: `${papers[0].subject} ${boardPaperPeriod(board, papers[0].year)}`, gradient: 'from-sky-500 to-blue-600' },
            { href: `${cbsePath(slug, 'syllabus')}#syllabus-${subject.slug}`, icon: <ListChecks className="h-5 w-5" />, title: 'Syllabus', text: `${c} ${subject.name}`, gradient: 'from-indigo-500 to-blue-600' },
          ]
            .filter((x): x is { href: string; icon: React.ReactElement; title: string; text: string; gradient: string } => !!x)
            .slice(0, 4)
            .map((x) => (
              <li key={x.title} className="min-w-0">
                <Link href={x.href} className="group flex h-full items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lg">
                  <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-md', x.gradient)}>{x.icon}</span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-foreground group-hover:text-primary">{x.title}</span>
                    <span className="block truncate text-xs text-muted-foreground">{x.text}</span>
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </PageSection>

      {(prev || next) && (
        <nav aria-label="More chapters" className="grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2">
          {prev ? (
            <Link href={prev.hubHref} className="group flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition hover:border-primary/30">
              <ArrowLeft className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
              <span className="min-w-0">
                <span className="block text-xs text-muted-foreground">Previous chapter</span>
                <span className="block truncate font-semibold text-foreground">{prev.name}</span>
              </span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
          {next && (
            <Link href={next.hubHref} className="group flex items-center justify-end gap-3 rounded-2xl border border-border bg-card p-4 text-right transition hover:border-primary/30">
              <span className="min-w-0">
                <span className="block text-xs text-muted-foreground">Next chapter</span>
                <span className="block truncate font-semibold text-foreground">{next.name}</span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
            </Link>
          )}
        </nav>
      )}

      <Link href={subject.hubHref} className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
        <ArrowLeft className="h-4 w-4" /> All {c} {subject.name} chapters
      </Link>

      <FaqSection inline title={`${chapter.name}: common questions`} faqs={faqs} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'LearningResource',
          name: `${title}`,
          description: `Topics, key points and practice for ${chapter.name} (${board.label} ${subject.name}).`,
          url: absoluteUrl(chapter.hubHref),
          inLanguage: 'en-IN',
          educationalLevel: board.label,
          learningResourceType: 'Chapter guide',
          about: { '@type': 'Thing', name: chapter.name },
          teaches: topics.map((t) => t.name),
          isPartOf: { '@type': 'CollectionPage', name: `${board.label} ${subject.name}`, url: absoluteUrl(subject.hubHref) },
          ...(chapter.mindMapHref ? { hasPart: { '@type': 'LearningResource', name: `${chapter.name} mind map`, url: absoluteUrl(chapter.mindMapHref) } } : {}),
        }}
      />
    </CbsePageShell>
  );
}

// ═══════════════════════════════ Routing & metadata ═══════════════════════════════

/** Subject (`[subject]`) and chapter (`[subject, chapter]`) hubs; null for anything else. */
export function subjectHubSubpage(board: CbseBoard, path: string[]): ExamSubpage | null {
  const [segment, chapterSlug] = path;
  if (!segment || isReservedSegment(segment) || path.length > 2) return null;
  const c = board.shortLabel;

  if (path.length === 1) {
    return {
      metadata: async (exam: LandingExam): Promise<Metadata> => {
        const data = await getCbseHubData(exam, board);
        const subject = findSubject(data, segment);
        if (!subject) return {};
        const chapters = subject.chapters.map((ch) => ch.name);
        return cbseMeta(
          subject.hubHref,
          `${board.label} ${subject.name}: Chapters, Mind Maps & ${board.copy.questionNoun === 'MCQs' ? 'MCQs' : 'Questions'}`,
          clip(
            `${board.label} ${subject.name} ${board.session}: all ${chapters.length} chapters — ${listFormat.format(chapters.slice(0, 4))}${chapters.length > 4 ? ' and more' : ''} — with topics, mind maps, practice ${board.copy.questionNoun} and ${boardPaperWords(board).Papers.toLowerCase()}.`,
            160,
          ),
          { image: ogImage('subject', `${c} ${subject.name}`, `${board.label} · ${board.sessionLabel}`, chapters) },
        );
      },
      render: async (exam) => {
        const data = await getCbseHubData(exam, board);
        const subject = findSubject(data, segment);
        if (!subject) notFound();
        const notes = await loadNotes(exam, [{ scope: 'subject', nodeId: subject.id }]);
        return <SubjectPage board={board} data={data} subject={subject} notes={notes} />;
      },
    };
  }

  return {
    metadata: async (exam: LandingExam): Promise<Metadata> => {
      const data = await getCbseHubData(exam, board);
      const subject = findSubject(data, segment);
      const chapter = subject?.chapters.find((ch) => ch.slug === chapterSlug);
      if (!subject || !chapter) return {};
      const topics = chapter.topics.map((t) => t.name.replace(/\s*\((?:[^)]*)\)$/, ''));
      return cbseMeta(
        chapter.hubHref,
        `${c} ${subject.name} ${chapter.name}: Topics${chapter.mindMapHref ? ', Mind Map' : ''} & ${board.copy.questionNoun === 'MCQs' ? 'MCQs' : 'Questions'}`,
        clip(
          `${board.label} ${subject.name} ${chapter.name}: ${topics.length ? `${listFormat.format(topics.slice(0, 4))}${topics.length > 4 ? ' and more' : ''}` : 'every topic'}, key points${chapter.mindMapHref ? ', an interactive mind map' : ''} and practice questions.`,
          160,
        ),
        { type: 'article', noindex: !chapterIndexable(chapter), image: ogImage('chapter', chapter.name, `${board.label} · ${subject.name}`, topics) },
      );
    },
    render: async (exam) => {
      const data = await getCbseHubData(exam, board);
      const subject = findSubject(data, segment);
      const chapter = subject?.chapters.find((ch) => ch.slug === chapterSlug);
      if (!subject || !chapter) notFound();
      const [map, notes, pyqs] = await Promise.all([
        chapter.mindMapHref ? loadChapterMindMap(exam, segment, chapter.slug) : null,
        loadNotes(exam, [
          { scope: 'chapter', nodeId: chapter.id },
          { scope: 'subject', nodeId: subject.id },
        ]),
        chapter.pyqCount > 0 ? questionRepository.listPublishedPyqs(exam.id, chapter.id) : [],
      ]);
      return <ChapterPage board={board} data={data} subject={subject} chapterSlug={chapter.slug} map={map} notes={notes} pyqs={pyqs} />;
    },
  };
}

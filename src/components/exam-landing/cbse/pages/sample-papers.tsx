import { notFound, redirect } from 'next/navigation';
import { BookOpen, CalendarDays, FileCheck2, GraduationCap } from 'lucide-react';
import type { ExamSubpage } from '@/components/exam-landing/registry';
import type { Crumb } from '@/components/exam-landing/shared/breadcrumbs';
import { ExamPageShell, SECTION_HEADING, type NextStep } from '@/components/exam-landing/shared/exam-page-shell';
import { MobileDock } from '../mobile-dock';
import Link from 'next/link';
import { ArrowRight, Layers, Network, Target } from 'lucide-react';
import { getCbseHubData, type LandingSubject } from '@/server/services/exam-landing/cbse';
import { subjectSegment } from '@/lib/mind-maps';
import { JsonLd } from '@/components/exam-landing/shared/json-ld';
import { SamplePaperStepper, samplePaperSteps } from '@/components/sample-papers/sample-paper-stepper';
import { YearGrid, summariseYears } from '@/components/sample-papers/year-grid';
import { YearNav } from '@/components/sample-papers/year-nav';
import { SamplePaperGrid } from '@/components/sample-papers/sample-paper-grid';
import { toCardPapers } from '@/components/sample-papers/sample-paper-card';
import { SamplePaperFaq } from '@/components/sample-papers/sample-paper-faq';
import { SamplePapersEmpty } from '@/components/sample-papers/sample-papers-empty';
import { PaperDocumentTabs } from '@/components/sample-papers/paper-document-tabs';
import { PaperChapters } from '@/components/sample-papers/paper-chapters';
import { questionRepository } from '@/server/repositories/question.repository';
import type { PaperQuestionRef } from '@/lib/pyq';
import { collectionJsonLd, emptyHubMetadata, hubFaqs, hubMetadata, paperFaqs, paperJsonLd, paperMetadata, yearMetadata } from '@/components/sample-papers/seo';
import { examEvent, paperWords, periodLabel, samplePapersPath } from '@/lib/sample-papers';
import { SITE_NAME, SITE_URL } from '@/lib/site-config';
import { formatDate } from '@/lib/utils';
import { loadSamplePaperExam, parseYearParam } from '@/server/services/sample-papers';
import type { CbseBoard } from '@/content/exams/cbse/types';
import { CbseNav } from '../page-shell';
import { cbsePath, cbseSteps } from '../paths';

// The paper flow — session/year → subject → paper — as inner pages of the board landing
// (/exams/{slug}/sample-papers[/{year}[/{subject}]]): CBSE sample papers and GATE previous
// year papers (see SAMPLE_PAPER_EXAMS in lib/sample-papers.ts for the exams and wording).

type Data = NonNullable<Awaited<ReturnType<typeof loadSamplePaperExam>>>;

function Shell({
  board,
  crumbs,
  nextSteps,
  nextStepsTitle,
  ...rest
}: {
  board: CbseBoard;
  /** Crumbs after Home › Exams › <exam>. */
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  intro: React.ReactNode;
  nextStepsTitle: string;
  nextSteps: NextStep[];
  children: React.ReactNode;
}) {
  return (
    <ExamPageShell
      {...rest}
      nav={<CbseNav board={board} current="sample-papers" />}
      sectionKey="sample-papers"
      dock={<MobileDock board={board} current="sample-papers" />}
      crumbs={[{ label: 'Home', href: '/' }, { label: 'Exams', href: '/exams' }, { label: board.label, href: cbsePath(board.examSlug) }, ...crumbs]}
      nextStepsTitle={nextStepsTitle}
      nextSteps={nextSteps}
    />
  );
}

// ── Step 1: sessions ───────────────────────────────────────────────────────────

function HubPage({ board, data }: { board: CbseBoard; data: Data }) {
  const slug = board.examSlug;
  const { config, papers, latestYear } = data;
  const steps = cbseSteps(board);
  const w = paperWords(config);
  const crumbs = [{ label: w.Papers }];

  // Nothing published yet: a helpful page instead of an error (kept out of search via noindex).
  if (latestYear === null) {
    return (
      <Shell
        board={board}
        crumbs={crumbs}
        eyebrow={config.eyebrow}
        title={`${config.label} ${w.Papers}`}
        intro={
          <p>
            Official {config.label} {w.paper}s and {w.scheme}s, {config.isBoard ? 'subject by subject, as soon as they are released' : 'year by year'}.
          </p>
        }
        nextStepsTitle=""
        nextSteps={[]}
      >
        <SamplePapersEmpty examSlug={slug} examLabel={config.label} words={w} />
      </Shell>
    );
  }

  const years = summariseYears(papers);
  const title = config.isBoard ? `${config.label} Sample Papers ${periodLabel(config, latestYear)} with Marking Scheme` : `${config.label} ${w.Papers} with ${w.Scheme}s`;
  const { steps: stepper, current } = samplePaperSteps(slug, config);

  return (
    <Shell
      board={board}
      crumbs={crumbs}
      eyebrow={config.eyebrow}
      title={title}
      intro={
        config.isBoard ? (
          <p>
            Read the official {config.label} sample papers and marking schemes for every subject. They follow the current syllabus and paper design, so they are the
            most reliable guide to your {examEvent(config, latestYear)}. Choose a session to begin.
          </p>
        ) : (
          <p>
            Read the official {config.label} question papers of past years, with {w.scheme}s. Solving them under exam conditions is the surest way to learn the pattern,
            the difficulty and the topics asked most often. Choose a year to begin.
          </p>
        )
      }
      nextStepsTitle={`Continue your ${board.shortLabel} preparation`}
      nextSteps={[steps.overview, steps['paper-pattern'], steps.practice, steps['mock-tests']]}
    >
      <SamplePaperStepper steps={stepper} current={current} />

      <section aria-labelledby="sessions-heading">
        <h2 id="sessions-heading" className={SECTION_HEADING}>
          Choose a {config.isBoard ? 'session' : 'year'}
        </h2>
        <p className="text-body-md mt-1.5 text-muted-foreground">
          Start with the latest paper; earlier {config.isBoard ? 'sessions' : 'years'} are good extra practice on the same {config.isBoard ? 'chapters' : 'topics'}.
        </p>
        <div className="mt-6">
          <YearGrid examSlug={slug} cfg={config} years={years} />
        </div>
      </section>

      <SamplePaperFaq title={`${config.label} ${w.Papers.toLowerCase()}: common questions`} faqs={hubFaqs(config, latestYear)} />

      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: title,
          url: new URL(samplePapersPath(slug), SITE_URL).toString(),
          publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: years.length,
            itemListElement: years.map((y, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: `${config.label} ${w.Paper} ${periodLabel(config, y.year)}`,
              url: new URL(samplePapersPath(slug, y.year), SITE_URL).toString(),
            })),
          },
        }}
      />
    </Shell>
  );
}

// ── Step 2: subjects for one session ───────────────────────────────────────────

/** The syllabus subject a paper belongs to ("mathematics-standard" → Mathematics). */
function syllabusSubjectFor(subjects: LandingSubject[], paperSubjectSlug: string) {
  return (
    subjects.find((s) => {
      const seg = subjectSegment(s.slug);
      return paperSubjectSlug === seg || paperSubjectSlug.startsWith(`${seg}-`);
    }) ?? null
  );
}

function YearPage({ board, data, year, subjects }: { board: CbseBoard; data: Data; year: number; subjects: LandingSubject[] }) {
  const slug = board.examSlug;
  const { config, years } = data;
  const papers = data.papers.filter((p) => p.year === year);
  const period = periodLabel(config, year);
  const w = paperWords(config);
  const title = `${config.label} ${w.Paper} ${period}: All ${config.isBoard ? 'Subjects' : 'Papers'}`;
  const { steps: stepper, current } = samplePaperSteps(slug, config, year);
  const steps = cbseSteps(board);

  return (
    <Shell
      board={board}
      crumbs={[{ label: w.Papers, href: samplePapersPath(slug) }, { label: period }]}
      eyebrow={`${config.eyebrow} · ${examEvent(config, year)}`}
      title={title}
      intro={
        <p>
          All {papers.length} official {config.label} {config.isBoard ? 'sample question paper' : w.paper}
          {papers.length === 1 ? '' : 's'} for {period}, each with its {w.scheme} where one was published. Choose a {config.isBoard ? 'subject' : 'paper'} to read it.
        </p>
      }
      nextStepsTitle={`More ${w.Papers.toLowerCase()}`}
      nextSteps={[
        { label: `All ${config.label} ${w.Papers.toLowerCase()}`, description: `Choose a different ${config.isBoard ? 'session' : 'year'}`, href: samplePapersPath(slug) },
        steps.overview,
        steps.practice,
      ]}
    >
      <SamplePaperStepper steps={stepper} current={current} />

      <section aria-labelledby="subjects-heading">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="subjects-heading" className={SECTION_HEADING}>
              Choose a {config.isBoard ? 'subject' : 'paper'}
            </h2>
            <p className="text-body-md mt-1.5 text-muted-foreground">
              {papers.length} {config.isBoard ? 'subject' : 'paper'}
              {papers.length === 1 ? '' : 's'} for {period}
            </p>
          </div>
          {years.length > 1 && <YearNav examSlug={slug} cfg={config} years={years} current={year} />}
        </div>
        <div className="mt-6">
          <SamplePaperGrid examSlug={slug} papers={toCardPapers(papers)} searchable schemeLabel={w.scheme} />
        </div>
      </section>

      {(() => {
        const study = [...new Map(papers.map((p) => syllabusSubjectFor(subjects, p.subjectSlug)).filter((s): s is LandingSubject => !!s).map((s) => [s.id, s])).values()];
        if (study.length === 0) return null;
        return (
          <section aria-labelledby="study-heading">
            <h2 id="study-heading" className={SECTION_HEADING}>
              Revise before you solve
            </h2>
            <p className="text-body-md mt-1.5 text-muted-foreground">Every subject&apos;s chapters, mind maps and MCQs — one click from here.</p>
            <ul className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {study.map((s) => (
                <li key={s.id} className="min-w-0">
                  <Link href={s.hubHref} className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md">
                    <span className="min-w-0">
                      <span className="block font-semibold text-foreground group-hover:text-primary">{s.name}</span>
                      <span className="block text-xs text-muted-foreground">
                        {s.chapters.length} chapters{s.mindMapCount ? ` · ${s.mindMapCount} mind maps` : ''}
                        {s.questionCount ? ` · ${s.questionCount} MCQs` : ''}
                      </span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })()}

      <JsonLd data={collectionJsonLd(samplePapersPath(slug, year), title, `Official ${config.label} ${w.paper}s for ${period}`, slug, config, papers)} />
    </Shell>
  );
}

// ── Step 3: the paper ──────────────────────────────────────────────────────────

function PaperPage({
  board,
  data,
  paper,
  subject,
  subjects,
  questions,
}: {
  board: CbseBoard;
  data: Data;
  paper: Data['papers'][number];
  subject: LandingSubject | null;
  subjects: LandingSubject[];
  questions: PaperQuestionRef[];
}) {
  const slug = board.examSlug;
  const { config, papers } = data;
  const period = periodLabel(config, paper.year);
  const w = paperWords(config);
  const name = `${config.label} ${paper.subject} ${w.Paper} ${period}`;
  const description = `Official ${name}${paper.hasMarkingScheme ? ` with ${w.scheme}` : ''}, to read online.`;
  const { steps: stepper, current } = samplePaperSteps(slug, config, paper.year, { name: paper.subject, slug: paper.subjectSlug });
  const sameYear = papers.filter((p) => p.year === paper.year && p.id !== paper.id);
  const sameSubject = papers.filter((p) => p.subjectSlug === paper.subjectSlug && p.id !== paper.id);

  const facts = [
    { icon: <GraduationCap className="h-4 w-4" />, label: 'Exam', value: config.label },
    { icon: <BookOpen className="h-4 w-4" />, label: 'Subject', value: paper.subject },
    { icon: <CalendarDays className="h-4 w-4" />, label: config.isBoard ? 'Session' : 'Year', value: config.isBoard ? `${period} (${examEvent(config, paper.year)})` : examEvent(config, paper.year) },
    { icon: <FileCheck2 className="h-4 w-4" />, label: w.Scheme, value: paper.hasMarkingScheme ? 'Included' : 'Not released' },
  ];

  return (
    <Shell
      board={board}
      crumbs={[
        { label: w.Papers, href: samplePapersPath(slug) },
        { label: period, href: samplePapersPath(slug, paper.year) },
        { label: paper.subject },
      ]}
      eyebrow={`${config.eyebrow} · ${period}`}
      title={`${name}${paper.hasMarkingScheme ? ` with ${w.Scheme}` : ''}`}
      intro={
        config.isBoard ? (
          <p>
            The official {config.label} {paper.subject} sample question paper for {period}
            {paper.hasMarkingScheme ? ', with the marking scheme examiners use' : ''}. Solve it in one sitting, then check every answer against the marking scheme to see
            exactly where marks are awarded in the {examEvent(config, paper.year)}.
          </p>
        ) : (
          <p>
            The official {config.label} {paper.subject} question paper from {period}
            {paper.hasMarkingScheme ? `, with its ${w.scheme}` : ''}. Solve it in one timed sitting, then check every answer and score yourself with the exam&apos;s
            marking, negative marks included.
          </p>
        )
      }
      nextStepsTitle={`More ${w.Papers.toLowerCase()}`}
      nextSteps={[
        ...sameSubject.slice(0, 3).map((p) => ({
          label: `${paper.subject} ${w.paper} ${periodLabel(config, p.year)}`,
          description: `${config.label} · ${examEvent(config, p.year)}`,
          href: samplePapersPath(slug, p.year, p.subjectSlug),
        })),
        { label: `All ${period} ${w.paper}s`, description: `Every ${config.label} ${config.isBoard ? 'subject' : 'paper'} for ${period}`, href: samplePapersPath(slug, paper.year) },
        { label: `All ${config.label} ${w.Papers.toLowerCase()}`, description: config.isBoard ? 'Every subject across all sessions' : 'Every paper across all years', href: samplePapersPath(slug) },
        ...(subject ? [{ key: 'syllabus', label: `${board.shortLabel} ${subject.name} chapters`, description: 'Topics, mind maps, MCQs and notes for every chapter', href: subject.hubHref }] : []),
        cbseSteps(board).practice,
      ]}
    >
      <SamplePaperStepper steps={stepper} current={current} />

      <section aria-label={`${paper.subject} ${w.paper} viewer`}>
        <PaperDocumentTabs paperId={paper.id} title={name} hasMarkingScheme={paper.hasMarkingScheme} schemeLabel={w.scheme} />
      </section>

      <section aria-labelledby="about-heading">
        <h2 id="about-heading" className={SECTION_HEADING}>
          About this {w.paper}
        </h2>
        <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">{f.icon}</span>
              <div className="min-w-0">
                <dt className="text-label-caps uppercase text-muted-foreground">{f.label}</dt>
                <dd className="text-body-md font-semibold text-foreground">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>
        <p className="text-body-sm mt-3 text-muted-foreground">Last updated {formatDate(paper.updatedAt)}.</p>
      </section>

      <PaperChapters paperName={`the ${paper.year} paper`} questions={questions} subjects={subject ? [subject] : subjects} />

      <section aria-labelledby="how-heading">
        <h2 id="how-heading" className={SECTION_HEADING}>
          How to practise with the {paper.subject} {w.paper}
        </h2>
        <ol className="text-body-md mt-4 list-decimal space-y-2 pl-5 text-muted-foreground marker:font-semibold marker:text-primary">
          <li>Read the general instructions and every section first, and plan how much time each one gets.</li>
          <li>Solve the full paper in one sitting within the time limit, on paper, without notes.</li>
          {paper.hasMarkingScheme && (
            <li>{config.isBoard ? 'Switch to the Marking scheme tab and mark your own answers point by point.' : 'Switch to the Answer key tab and score your answers, counting negative marks for wrong MCQs.'}</li>
          )}
          <li>List the chapters where you lost marks, revise them, then practise those chapters before the next paper.</li>
        </ol>
      </section>

      {subject && (
        <section aria-labelledby="revise-heading">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 id="revise-heading" className={SECTION_HEADING}>
                Revise {subject.name} chapter by chapter
              </h2>
              <p className="text-body-md mt-1.5 text-muted-foreground">Lost marks on a question? Open its chapter for the topics, key points, mind map and MCQs.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link href={subject.hubHref} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                <Layers className="h-4 w-4" /> {subject.name} guide
              </Link>
              {subject.questionCount > 0 && (
                <Link href={subject.practiceHref} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border px-4 text-sm font-semibold hover:border-primary/40">
                  <Target className="h-4 w-4" /> {subject.questionCount} MCQs
                </Link>
              )}
            </div>
          </div>
          <ol className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {subject.chapters.map((ch, i) => (
              <li key={ch.id} className="min-w-0">
                <Link href={ch.hubHref} className="group flex items-center gap-3 rounded-xl border border-border bg-card px-3.5 py-3 transition hover:border-primary/30 hover:shadow-sm">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">{i + 1}</span>
                  <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground group-hover:text-primary">{ch.name}</span>
                  {ch.mindMapHref && <Network className="h-3.5 w-3.5 shrink-0 text-violet-500" aria-label="Has a mind map" />}
                  {ch.questionCount > 0 && <span className="shrink-0 text-xs text-muted-foreground tabular-nums">{ch.questionCount} Qs</span>}
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {sameYear.length > 0 && (
        <section aria-labelledby="more-heading">
          <h2 id="more-heading" className={SECTION_HEADING}>
            Other {config.label} {w.paper}s {period}
          </h2>
          <div className="mt-5">
            <SamplePaperGrid examSlug={slug} papers={toCardPapers(sameYear)} schemeLabel={w.scheme} />
          </div>
        </section>
      )}

      <SamplePaperFaq title={`${paper.subject} ${w.paper}: common questions`} faqs={paperFaqs(config, paper)} />
      <JsonLd data={paperJsonLd(slug, config, paper, description)} />
    </Shell>
  );
}

// ── Resolution ─────────────────────────────────────────────────────────────────

/**
 * Where a sample-paper path leads: a page to render, or a path to redirect to (a session
 * with no papers or a mistyped year goes to the hub; a removed paper goes up to its
 * session if that still has papers). null → 404.
 */
async function resolve(examSlug: string, rest: string[]) {
  const data = await loadSamplePaperExam(examSlug);
  if (!data) return null;
  if (rest.length === 0) return { kind: 'hub' as const, data };

  const year = parseYearParam(rest[0]);
  const hasYear = year !== null && data.papers.some((p) => p.year === year);
  if (rest.length === 1) return hasYear ? { kind: 'year' as const, data, year: year! } : samplePapersPath(examSlug);

  const paper = data.papers.find((p) => p.year === year && p.subjectSlug === rest[1]);
  if (paper) return { kind: 'paper' as const, data, paper };
  return hasYear ? samplePapersPath(examSlug, year!) : samplePapersPath(examSlug);
}

/** The sample-paper inner page for `rest` (the path after /sample-papers), or null. */
export function samplePaperSubpage(board: CbseBoard, rest: string[]): ExamSubpage | null {
  if (rest.length > 2) return null;
  return {
    metadata: async (exam) => {
      const r = await resolve(exam.slug, rest);
      if (!r || typeof r === 'string') return {};
      if (r.kind === 'hub') return r.data.latestYear === null ? emptyHubMetadata(exam.slug, r.data.config) : hubMetadata(exam.slug, r.data.config, r.data.latestYear);
      if (r.kind === 'year') return yearMetadata(exam.slug, r.data.config, r.year, r.data.papers.filter((p) => p.year === r.year).length);
      return paperMetadata(exam.slug, r.data.config, r.paper);
    },
    render: async (exam) => {
      const r = await resolve(exam.slug, rest);
      if (!r) notFound();
      if (typeof r === 'string') redirect(r);
      if (r.kind === 'hub') return <HubPage board={board} data={r.data} />;
      // Syllabus subjects, for "revise this subject" links (cached per request).
      const { subjects } = await getCbseHubData(exam, board);
      if (r.kind === 'year') return <YearPage board={board} data={r.data} year={r.year} subjects={subjects} />;
      const questions = await questionRepository.listPublishedByPaper(r.paper.id);
      return <PaperPage board={board} data={r.data} paper={r.paper} subject={syllabusSubjectFor(subjects, r.paper.subjectSlug)} subjects={subjects} questions={questions} />;
    },
  };
}

import Link from 'next/link';
import { ArrowRight, FileStack, History, Target } from 'lucide-react';
import { PageSection } from '@/components/exam-landing/shared/exam-page-shell';
import { InlineMarkdown } from '@/components/questions/inline-markdown';
import { askedInSentence, pyqLabel, type YearCount } from '@/lib/pyq';
import { samplePapersPath } from '@/lib/sample-papers';
import type { PublishedPyq } from '@/server/repositories/question.repository';

// A chapter's previous-year questions: how often and when it was asked, a preview of the
// questions with their source (year, question number, paper), and a way to practise only them.

const SHOWN = 8;

/** First paragraph of a question, for a two-line preview. Full question is in practice. */
function preview(stem: string): string {
  return stem.split(/\n\s*\n/).find((p) => p.trim())?.trim() ?? stem;
}

export function PyqSection({
  examSlug,
  examLabel,
  chapterName,
  count,
  years,
  pyqs,
  practiceHref,
}: {
  examSlug: string;
  examLabel: string;
  chapterName: string;
  count: number;
  years: YearCount[];
  pyqs: PublishedPyq[];
  practiceHref: string;
}) {
  if (count === 0) return null;
  // Name the paper only when a year has more than one (e.g. two GATE CS shifts).
  const papersPerYear = new Map<number, Set<string>>();
  for (const q of pyqs) if (q.year && q.paperId) papersPerYear.set(q.year, (papersPerYear.get(q.year) ?? new Set()).add(q.paperId));
  const asked = askedInSentence(years);

  return (
    <PageSection
      id="pyqs"
      title={`${chapterName}: previous year questions`}
      description={`${count} ${count === 1 ? 'question' : 'questions'} from past ${examLabel} papers${asked ? `. ${asked}.` : '.'}`}
      action={
        <Link href={practiceHref} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          Practise all {count} <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      }
    >
      {years.length > 0 && (
        <ul className="mb-4 flex flex-wrap gap-1.5" aria-label="Questions per year">
          {years.map((y) => (
            <li key={y.year} className="rounded-full border border-border bg-card px-3 py-1 text-xs tabular-nums text-foreground">
              <span className="font-semibold">{y.year}</span>
              <span className="text-muted-foreground"> · {y.count} Q</span>
            </li>
          ))}
        </ul>
      )}

      <ol className="space-y-2">
        {pyqs.slice(0, SHOWN).map((q) => {
          const label = q.year ? pyqLabel(examLabel, { year: q.year, questionNo: q.questionNo, paper: q.paperSubject }, { namePaper: (papersPerYear.get(q.year)?.size ?? 0) > 1 }) : `${examLabel} previous year`;
          return (
            <li key={q.id} className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-start sm:gap-4">
              <div className="min-w-0 flex-1">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-primary">
                  <History className="h-3.5 w-3.5" aria-hidden /> {label}
                </p>
                <div className="mt-1 line-clamp-2 text-sm text-foreground">
                  <InlineMarkdown content={preview(q.stem)} />
                </div>
              </div>
              {q.year && q.paperSubjectSlug && (
                <Link
                  href={samplePapersPath(examSlug, q.year, q.paperSubjectSlug)}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-primary/40"
                >
                  <FileStack className="h-3.5 w-3.5" /> {q.year} paper
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      <Link
        href={practiceHref}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow hover:bg-primary/90"
      >
        <Target className="h-4 w-4" />
        {count > SHOWN ? `Practise all ${count} previous year questions` : 'Practise these with solutions'}
      </Link>
    </PageSection>
  );
}

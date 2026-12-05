import Link from 'next/link';
import { ArrowRight, CalendarClock, CheckCircle2, FileText } from 'lucide-react';
import { LandingSection, SectionHeader } from '@/components/exam-landing/shared/section-header';
import type { CbseBoard } from '@/content/exams/cbse/types';
import { GATE_KEY_DATES } from '@/content/exams/gate/guidance';
import { gatePath } from './paths';
import { QuestionTypes } from './question-types';

// "What is this exam": key facts, the dates of the season, and the three question types —
// the GATE-specific things a board exam page never needs to explain.
export function GateExamOverview({ board }: { board: CbseBoard }) {
  const pattern = board.examPattern;
  return (
    <LandingSection id="overview" muted>
      <SectionHeader
        eyebrow="The exam"
        icon={<FileText className="h-3.5 w-3.5" />}
        title={`${board.label} ${board.session} at a glance`}
        description={board.patternIntro}
        action={
          <Link href={gatePath(board.examSlug, 'paper-pattern')} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            Full exam pattern <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        }
      />

      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <dl className="grid content-start gap-3 sm:grid-cols-2">
          {board.keyFacts.map((f) => (
            <div key={f.label} className="flex flex-col rounded-xl border border-border bg-card p-5">
              <dt className="text-label-caps text-muted-foreground uppercase">{f.label}</dt>
              <dd className="text-body-md mt-1 font-semibold text-foreground">{f.value}</dd>
            </div>
          ))}
        </dl>

        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="flex items-center gap-2 font-semibold text-foreground">
            <CalendarClock className="h-4 w-4 text-secondary" aria-hidden /> {board.sessionLabel} dates
          </h3>
          <ol className="mt-4 space-y-3">
            {GATE_KEY_DATES.map((d) => (
              <li key={d.label} className="flex items-start gap-3 text-sm">
                <CheckCircle2 className={`mt-0.5 h-4 w-4 shrink-0 ${d.done ? 'text-emerald-500' : 'text-border'}`} aria-hidden />
                <span className="flex-1 text-muted-foreground">{d.label}</span>
                <span className="text-right font-medium text-foreground">{d.value}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-xs text-muted-foreground">Dates from the GATE 2027 notifications; the organising institute may change them.</p>
        </div>
      </div>

      {pattern && (
        <div className="mt-10">
          <h3 className="text-headline-md text-foreground">Three kinds of question</h3>
          <p className="text-body-md mt-1 text-muted-foreground">Only MCQs have negative marking — knowing this changes how you attempt the paper.</p>
          <div className="mt-5">
            <QuestionTypes pattern={pattern} />
          </div>
        </div>
      )}
    </LandingSection>
  );
}

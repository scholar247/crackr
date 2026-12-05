import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PageSection } from '@/components/exam-landing/shared/exam-page-shell';
import type { CbseLandingData } from '@/server/services/exam-landing/cbse';
import { CbsePageShell } from '../../cbse/page-shell';
import { PatternHighlights } from '../../cbse/paper-pattern';
import { QuestionTypes } from '../question-types';
import { MarksCalculator } from '../marks-calculator';
import { gatePath } from '../paths';

// GATE exam pattern: the paper's sections, the three question types and how each is marked,
// then a raw-marks calculator. Lives at /paper-pattern so existing links keep working.
export function GateExamPatternPage({ data }: { data: CbseLandingData }) {
  const { board, links } = data;
  const c = board.shortLabel;
  const pattern = board.examPattern!;

  return (
    <CbsePageShell
      board={board}
      current="paper-pattern"
      eyebrow={`${board.eyebrow} · ${board.sessionLabel}`}
      title={`${board.label} Exam Pattern ${board.session} & Marking Scheme`}
      intro={<>{board.patternIntro} Below is how the paper is split, the three question types and how each is marked — then work out your own marks.</>}
    >
      <PageSection id="rules" title={`${c} at a glance`}>
        <PatternHighlights board={board} />
      </PageSection>

      <PageSection id="sections" title={`${c} paper sections`}>
        <div className="overflow-x-auto rounded-2xl border border-border bg-card p-5">
          <div className="flex h-2 overflow-hidden rounded-full bg-border" aria-hidden>
            {pattern.sections.map((sec, i) => (
              <div key={sec.name} className={i % 2 === 0 ? 'bg-secondary/50' : 'bg-secondary'} style={{ width: `${(sec.marks / pattern.totalMarks) * 100}%` }} />
            ))}
          </div>
          <table className="mt-4 w-full text-sm">
            <caption className="sr-only">Sections of the paper, with questions and marks</caption>
            <thead className="text-left text-xs tracking-wide text-muted-foreground uppercase">
              <tr>
                <th scope="col" className="py-2 font-semibold">Section</th>
                <th scope="col" className="py-2 font-semibold">Questions</th>
                <th scope="col" className="py-2 text-right font-semibold">Marks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {pattern.sections.map((sec) => (
                <tr key={sec.name} className="align-top">
                  <td className="py-3 pr-3">
                    <span className="font-medium text-foreground">{sec.name}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">{sec.detail}</span>
                  </td>
                  <td className="py-3 pr-3 text-foreground">{sec.questions}</td>
                  <td className="py-3 text-right font-semibold text-foreground tabular-nums">{sec.marks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </PageSection>

      <PageSection id="question-types" title="MCQ, MSQ and NAT: how each is marked" description="Only MCQs lose marks for a wrong answer. MSQs score only when every correct option — and nothing else — is chosen.">
        <QuestionTypes pattern={pattern} showNotes />
        <p className="mt-4 text-xs text-muted-foreground">{board.patternSource}</p>
      </PageSection>

      <PageSection id="calculator" title={`${c} marks calculator`} description="Enter your correct and wrong answers from a mock or the official answer key to get your raw marks out of 100.">
        <MarksCalculator />
      </PageSection>

      <PageSection id="next" title="Try the pattern yourself" description={`Take a timed ${board.label} mock in one 3-hour sitting, then score it here with negative marks.`}>
        <div className="flex flex-wrap gap-3">
          <Button className="rounded-full" asChild>
            <Link href={gatePath(board.examSlug, 'mock-tests')}>
              {c} mock tests <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" className="rounded-full" asChild>
            <Link href={links.practice}>Practise by topic</Link>
          </Button>
        </div>
      </PageSection>
    </CbsePageShell>
  );
}

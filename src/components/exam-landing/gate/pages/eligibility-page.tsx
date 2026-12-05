import { CheckCircle2 } from 'lucide-react';
import { PageSection } from '@/components/exam-landing/shared/exam-page-shell';
import { FaqSection } from '@/components/exam-landing/shared/faq-section';
import type { CbseBoard } from '@/content/exams/cbse/types';
import { GATE_ELIGIBILITY, GATE_ELIGIBILITY_FAQS, GATE_ORGANISER } from '@/content/exams/gate/guidance';
import { CbsePageShell } from '../../cbse/page-shell';

export function GateEligibilityPage({ board }: { board: CbseBoard }) {
  const e = GATE_ELIGIBILITY;
  return (
    <CbsePageShell
      board={board}
      current="eligibility"
      eyebrow={`${board.eyebrow} · ${board.sessionLabel}`}
      title={`${board.label} ${board.session} Eligibility & Qualifying Marks`}
      intro={
        <>
          Who can apply for {board.sessionLabel} and the marks needed to qualify. Confirm in the brochure on the{' '}
          <a href={GATE_ORGANISER.site} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
            official GATE 2027 website
          </a>
          .
        </>
      }
    >
      <PageSection id="who" title="Who can take GATE">
        <ul className="grid gap-3 sm:grid-cols-2">
          {e.points.map((p) => (
            <li key={p.title} className="flex gap-3 rounded-2xl border border-border bg-card p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" aria-hidden />
              <div>
                <h3 className="font-semibold text-foreground">{p.title}</h3>
                <p className="mt-0.5 text-sm text-muted-foreground">{p.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </PageSection>

      <PageSection id="qualifying" title="Qualifying marks">
        <dl className="divide-y divide-border rounded-2xl border border-border bg-card">
          {e.qualifying.map((q) => (
            <div key={q.category} className="flex flex-wrap justify-between gap-2 p-4 text-sm">
              <dt className="font-medium text-foreground">{q.category}</dt>
              <dd className="text-muted-foreground">{q.rule}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-sm text-muted-foreground">{e.scoreNote}</p>
      </PageSection>

      <FaqSection title={`${board.label} eligibility: common questions`} faqs={GATE_ELIGIBILITY_FAQS} />
    </CbsePageShell>
  );
}

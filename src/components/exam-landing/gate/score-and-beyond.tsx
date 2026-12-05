import { Compass, GraduationCap } from 'lucide-react';
import { LandingSection, SectionHeader } from '@/components/exam-landing/shared/section-header';
import type { CbseBoard } from '@/content/exams/cbse/types';
import { AFTER_GATE, GATE_STRATEGY } from '@/content/exams/gate/guidance';

// Two short home-page sections that used to be their own pages: how to score (where the
// marks are + how to attempt each question type) and what the score opens up afterwards.
export function GateStrategy({ board }: { board: CbseBoard }) {
  const s = GATE_STRATEGY;
  return (
    <LandingSection id="strategy" muted>
      <SectionHeader eyebrow="Strategy" icon={<Compass className="h-3.5 w-3.5" />} title={`How to score in ${board.label}`} description="Where the 100 marks come from, and how the marking should change the way you attempt the paper." />
      <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h3 className="font-semibold text-foreground">Where the marks are</h3>
          <div className="mt-4 flex h-3 overflow-hidden rounded-full bg-border" aria-hidden>
            {s.marks.map((m) => (
              <div key={m.label} className={m.tone} style={{ width: `${m.value}%` }} />
            ))}
          </div>
          <ul className="mt-4 space-y-2">
            {s.marks.map((m) => (
              <li key={m.label} className="flex items-center gap-3 text-sm">
                <span className={`h-2.5 w-2.5 rounded-full ${m.tone}`} aria-hidden />
                <span className="flex-1 text-muted-foreground">{m.label}</span>
                <span className="font-semibold text-foreground tabular-nums">~{m.value}</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {s.rules.map((r) => (
            <li key={r.title} className="rounded-2xl border border-border bg-card p-4">
              <h3 className="text-sm font-semibold text-foreground">{r.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </LandingSection>
  );
}

export function AfterGate({ board }: { board: CbseBoard }) {
  return (
    <LandingSection id="after-gate">
      <SectionHeader eyebrow="After GATE" icon={<GraduationCap className="h-3.5 w-3.5" />} title={`What a ${board.label} score opens up`} description="A GATE score is valid for three years. The result is expected around 19 March 2027." />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {AFTER_GATE.map((a) => (
          <li key={a.title} className="rounded-2xl border border-border bg-card p-5">
            <span className="rounded-full bg-secondary/10 px-2.5 py-0.5 text-xs font-semibold text-secondary">{a.tag}</span>
            <h3 className="mt-3 font-semibold text-foreground">{a.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{a.text}</p>
          </li>
        ))}
      </ul>
    </LandingSection>
  );
}

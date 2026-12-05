import type { ReactNode } from 'react';
import { Check, Info } from 'lucide-react';
import type { ExamPaperPattern } from '@/content/exams/cbse/types';

// The three GATE question formats, each with a tiny mock of how it looks on screen so a
// first-time candidate can tell them apart at a glance. Marking comes from the pattern.
const DEMO: Record<string, { stem: string; body: ReactNode; tone: string }> = {
  MCQ: {
    stem: 'Pick the one correct option',
    tone: 'from-sky-500 to-blue-600',
    body: <OptionDemo picks={[false, true, false, false]} round />,
  },
  MSQ: {
    stem: 'Pick every correct option',
    tone: 'from-violet-500 to-fuchsia-600',
    body: <OptionDemo picks={[true, false, true, false]} />,
  },
  NAT: {
    stem: 'Type the value',
    tone: 'from-emerald-500 to-teal-600',
    body: (
      <div className="mt-3 flex items-center gap-2">
        <span className="flex h-9 flex-1 items-center rounded-md border border-border bg-background px-3 font-mono text-sm text-foreground">12.75</span>
        <span className="text-xs text-muted-foreground">e.g. 12.70 – 12.80</span>
      </div>
    ),
  },
};

function OptionDemo({ picks, round }: { picks: boolean[]; round?: boolean }) {
  return (
    <ul className="mt-3 grid grid-cols-2 gap-1.5" aria-hidden>
      {picks.map((on, i) => (
        <li key={i} className={`flex items-center gap-2 rounded-md border px-2 py-1.5 text-xs ${on ? 'border-primary bg-primary/10 text-foreground' : 'border-border text-muted-foreground'}`}>
          <span className={`flex h-4 w-4 items-center justify-center border ${round ? 'rounded-full' : 'rounded'} ${on ? 'border-primary bg-primary text-primary-foreground' : 'border-border'}`}>
            {on && <Check className="h-3 w-3" />}
          </span>
          Option {String.fromCharCode(65 + i)}
        </li>
      ))}
    </ul>
  );
}

export function QuestionTypes({ pattern, showNotes = false }: { pattern: ExamPaperPattern; showNotes?: boolean }) {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        {pattern.questionTypes.map((t) => {
          const demo = DEMO[t.name];
          return (
            <article key={t.name} className="flex flex-col rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <span className={`rounded-lg bg-gradient-to-br ${demo?.tone ?? 'from-primary to-violet-600'} px-2.5 py-1 font-mono text-sm font-bold text-white`}>{t.name}</span>
                <h3 className="text-sm font-semibold text-foreground">{t.full}</h3>
              </div>
              {demo && (
                <div className="mt-4 rounded-xl border border-dashed border-border bg-muted/30 p-3">
                  <p className="text-xs font-medium text-muted-foreground">{demo.stem}</p>
                  {demo.body}
                </div>
              )}
              <dl className="text-body-sm mt-4 space-y-2">
                <div>
                  <dt className="text-label-caps text-muted-foreground uppercase">Marks</dt>
                  <dd className="text-foreground">{t.marking}</dd>
                </div>
                <div>
                  <dt className="text-label-caps text-muted-foreground uppercase">Negative marking</dt>
                  <dd className="text-foreground">{t.negative}</dd>
                </div>
              </dl>
            </article>
          );
        })}
      </div>
      {showNotes && (
        <ul className="space-y-2">
          {pattern.notes.map((n) => (
            <li key={n} className="text-body-sm flex gap-2 rounded-lg bg-muted/50 p-3 text-muted-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              {n}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

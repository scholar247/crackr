'use client';

import { useState } from 'react';

// Raw-marks calculator for a GATE paper: enter how many questions of each kind you got right
// and wrong (from a mock or the official answer key) and see the marks with negative marking.
// Students search for this every February when the answer key comes out.

type Row = { key: string; label: string; marks: number; negative: number };

const ROWS: Row[] = [
  { key: 'mcq1', label: '1-mark MCQ', marks: 1, negative: 1 / 3 },
  { key: 'mcq2', label: '2-mark MCQ', marks: 2, negative: 2 / 3 },
  { key: 'other1', label: '1-mark MSQ / NAT', marks: 1, negative: 0 },
  { key: 'other2', label: '2-mark MSQ / NAT', marks: 2, negative: 0 },
];

const clamp = (v: string) => Math.max(0, Math.min(65, Math.floor(Number(v) || 0)));

export function MarksCalculator() {
  const [values, setValues] = useState<Record<string, { right: number; wrong: number }>>(() => Object.fromEntries(ROWS.map((r) => [r.key, { right: 0, wrong: 0 }])));

  const set = (key: string, field: 'right' | 'wrong', v: string) => setValues((prev) => ({ ...prev, [key]: { ...prev[key], [field]: clamp(v) } }));

  let positive = 0;
  let negative = 0;
  let attempted = 0;
  for (const r of ROWS) {
    const { right, wrong } = values[r.key];
    positive += right * r.marks;
    negative += wrong * r.negative;
    attempted += right + wrong;
  }
  const total = Math.max(0, positive - negative);
  const overflow = attempted > 65;

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <caption className="sr-only">Correct and wrong answers by question type</caption>
          <thead className="text-left text-xs tracking-wide text-muted-foreground uppercase">
            <tr>
              <th scope="col" className="py-2 font-semibold">Question type</th>
              <th scope="col" className="py-2 font-semibold">Correct</th>
              <th scope="col" className="py-2 font-semibold">Wrong</th>
              <th scope="col" className="py-2 text-right font-semibold">Marks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {ROWS.map((r) => {
              const v = values[r.key];
              const net = v.right * r.marks - v.wrong * r.negative;
              return (
                <tr key={r.key}>
                  <th scope="row" className="py-2.5 pr-3 font-medium text-foreground">
                    {r.label}
                    <span className="block text-xs font-normal text-muted-foreground">{r.negative ? `−${r.marks === 1 ? '1/3' : '2/3'} per wrong answer` : 'No negative marking'}</span>
                  </th>
                  {(['right', 'wrong'] as const).map((field) => (
                    <td key={field} className="py-2.5 pr-3">
                      <input
                        type="number"
                        inputMode="numeric"
                        min={0}
                        max={65}
                        value={v[field] || ''}
                        placeholder="0"
                        onChange={(e) => set(r.key, field, e.target.value)}
                        aria-label={`${r.label}: ${field === 'right' ? 'correct' : 'wrong'} answers`}
                        className="h-9 w-20 rounded-md border border-border bg-background px-2 text-foreground tabular-nums focus:border-primary focus:outline-none"
                      />
                    </td>
                  ))}
                  <td className="py-2.5 text-right font-semibold text-foreground tabular-nums">{net.toFixed(2)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-4 rounded-xl bg-primary/5 p-4" aria-live="polite">
        <div className="text-sm text-muted-foreground">
          <span className="text-foreground">+{positive.toFixed(2)}</span> for correct answers, <span className="text-foreground">−{negative.toFixed(2)}</span> for wrong MCQs
        </div>
        <div className="text-right">
          <span className="block text-xs tracking-wide text-muted-foreground uppercase">Raw marks</span>
          <span className="text-3xl font-extrabold text-foreground tabular-nums">{total.toFixed(2)}</span>
          <span className="text-sm text-muted-foreground"> / 100</span>
        </div>
      </div>
      {overflow && <p className="mt-3 text-sm text-destructive">That is more than the 65 questions in a GATE paper — check your numbers.</p>}
      <p className="mt-3 text-xs text-muted-foreground">
        Raw marks only. Your GATE score (out of 1000) also depends on the toppers&apos; marks and the qualifying mark of your paper, and multi-session papers are normalised first.
      </p>
    </div>
  );
}

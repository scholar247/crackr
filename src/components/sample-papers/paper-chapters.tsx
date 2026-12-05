import Link from 'next/link';
import { ArrowRight, Target } from 'lucide-react';
import { SECTION_HEADING } from '@/components/exam-landing/shared/exam-page-shell';
import { groupByChapter, type PaperQuestionRef } from '@/lib/pyq';
import type { LandingChapter, LandingSubject } from '@/server/services/exam-landing/cbse';

// The questions of one previous-year paper, chapter by chapter: which chapters it tested,
// with how many questions and their numbers, each linking to the chapter's page and its PYQs.

/** "Q.3, 7, 12" — or "Q.3, 7, 12 +4" past `max`. */
function questionList(nos: number[], max = 8): string {
  if (nos.length === 0) return '';
  const shown = nos.slice(0, max).join(', ');
  return `Q.${shown}${nos.length > max ? ` +${nos.length - max}` : ''}`;
}

export function PaperChapters({ paperName, questions, subjects }: { paperName: string; questions: PaperQuestionRef[]; subjects: LandingSubject[] }) {
  if (questions.length === 0) return null;
  const chapters = subjects.flatMap((s) => s.chapters.map((ch) => ({ ...ch, subjectName: s.name })));
  const { groups, untagged } = groupByChapter<LandingChapter & { subjectName: string }>(questions, chapters);
  if (groups.length === 0) return null;
  const multiSubject = new Set(groups.map((g) => g.chapter.subjectName)).size > 1;

  return (
    <section aria-labelledby="paper-chapters-heading">
      <h2 id="paper-chapters-heading" className={SECTION_HEADING}>
        Questions in this paper, chapter by chapter
      </h2>
      <p className="text-body-md mt-1.5 text-muted-foreground">
        {questions.length} questions from {paperName} are tagged to {groups.length} {groups.length === 1 ? 'chapter' : 'chapters'}. Open a chapter to revise it, or practise
        every past question from it.
        {untagged > 0 ? ` ${untagged} more ${untagged === 1 ? 'is' : 'are'} not tagged to a chapter yet.` : ''}
      </p>
      <ul className="mt-5 grid grid-cols-[minmax(0,1fr)] gap-2 md:grid-cols-2">
        {groups.map(({ chapter, count, questionNos }) => (
          <li key={chapter.id} className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-card p-3.5">
            <span className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 px-2 text-sm font-bold text-primary tabular-nums" aria-label={`${count} questions`}>
              {count}
            </span>
            <div className="min-w-0 flex-1">
              <Link href={`${chapter.hubHref}#pyqs`} className="group inline-flex max-w-full items-center gap-1 font-medium text-foreground hover:text-primary">
                <span className="truncate">{chapter.name}</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 opacity-0 transition group-hover:opacity-100" />
              </Link>
              <p className="truncate text-xs text-muted-foreground">{[multiSubject && chapter.subjectName, questionList(questionNos)].filter(Boolean).join(' · ')}</p>
            </div>
            <Link
              href={chapter.pyqPracticeHref}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium hover:border-primary/40"
              aria-label={`Practise ${chapter.name} previous year questions`}
            >
              <Target className="h-3.5 w-3.5" /> PYQs
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

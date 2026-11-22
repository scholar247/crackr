import Link from 'next/link';
import { ChevronRight, Layers, Network, Target } from 'lucide-react';
import type { CbseContext } from '@/server/services/exam-landing/cbse-links';

// "Part of CBSE Class 10 › Science › Electricity" — shown on content that lives outside the
// exam pages (a blog note) so readers can jump straight to the chapter, its mind map and
// its practice in one click.
export function CbseContextCard({ context }: { context: CbseContext }) {
  const { exam, subject, chapter } = context;
  return (
    <aside aria-label="Where this fits in the syllabus" className="rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 via-transparent to-violet-500/5 p-4 sm:p-5">
      <p className="flex flex-wrap items-center gap-1 text-xs font-semibold tracking-wide text-primary uppercase">
        <span>Part of {exam.label}</span>
        <ChevronRight className="h-3 w-3" aria-hidden />
        <Link href={subject.href} className="hover:underline">
          {subject.name}
        </Link>
        {chapter && (
          <>
            <ChevronRight className="h-3 w-3" aria-hidden />
            <Link href={chapter.href} className="hover:underline">
              {chapter.name}
            </Link>
          </>
        )}
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {chapter ? (
          <>
            <Link href={chapter.href} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
              <Layers className="h-4 w-4" /> {chapter.name} guide
            </Link>
            {chapter.mindMapHref && (
              <Link href={`${chapter.mindMapHref}#mind-map`} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-sm font-semibold hover:border-primary/40 hover:text-primary">
                <Network className="h-4 w-4" /> Mind map
              </Link>
            )}
            <Link href={chapter.practiceHref} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-sm font-semibold hover:border-primary/40 hover:text-primary">
              <Target className="h-4 w-4" /> Practise MCQs
            </Link>
          </>
        ) : null}
        <Link href={subject.href} className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-card px-4 text-sm font-semibold hover:border-primary/40 hover:text-primary">
          All {subject.name} chapters
        </Link>
      </div>
    </aside>
  );
}

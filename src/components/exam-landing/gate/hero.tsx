import Link from 'next/link';
import type { ReactNode } from 'react';
import { CalendarClock, ClipboardCheck, FileQuestion, Layers, Network, Sparkles, Target } from 'lucide-react';
import { Breadcrumbs } from '@/components/exam-landing/shared/breadcrumbs';
import type { CbseBoard, RoadmapPhase } from '@/content/exams/cbse/types';
import { GATE_ORGANISER } from '@/content/exams/gate/guidance';
import { SharePageButton } from '../cbse/share-page-button';
import { absoluteUrl } from '../cbse/seo';
import { gatePath } from './paths';
import { PaperSwitcher } from './paper-switcher';

interface HeroProps {
  board: CbseBoard;
  practiceHref: string;
  phase: RoadmapPhase;
  stats: { subjects: number; chapters: number; mcqs: number; pyqs: number };
  mindMapCount: number;
  daysToExam: number | null;
  notifications: ReactNode;
}

// GATE's first screen: paper switcher, countdown, practice and mock tests up front, and the
// organising institute.
export function GateHero({ board, practiceHref, phase, stats, mindMapCount, daysToExam, notifications }: HeroProps) {
  const slug = board.examSlug;
  const chips = [
    { icon: <FileQuestion className="h-4 w-4" />, value: stats.mcqs, label: 'practice questions' },
    { icon: <Layers className="h-4 w-4" />, value: stats.chapters, label: 'chapters' },
    { icon: <Network className="h-4 w-4" />, value: mindMapCount, label: 'mind maps' },
  ].filter((c) => c.value > 0);

  return (
    <section className="relative overflow-hidden bg-background">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="exam-float absolute -top-40 -left-32 h-[28rem] w-[28rem] rounded-full bg-primary/20 blur-3xl" />
        <div className="exam-float-slow absolute top-10 right-[-6rem] h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="absolute inset-0 [background-image:linear-gradient(color-mix(in_oklab,var(--foreground)_6%,transparent)_1px,transparent_1px),linear-gradient(90deg,color-mix(in_oklab,var(--foreground)_6%,transparent)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black_5%,transparent_70%)]" />
      </div>

      <div className="relative mx-auto max-w-page px-4 pt-5 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Exams', href: '/exams' }, { label: board.label }]} />
      </div>

      <div className="relative mx-auto grid max-w-page gap-8 px-4 pt-6 pb-10 sm:px-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-x-12 lg:px-8 lg:pt-8 lg:pb-14">
        <div className="min-w-0">
          <PaperSwitcher current={slug} />

          <h1 className="mt-5 text-[2.15rem] leading-[1.12] font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-[3.4rem]">
            {board.copy.heroTitle}{' '}
            <span className="bg-gradient-to-r from-primary via-sky-500 to-emerald-500 bg-clip-text text-transparent">Preparation</span>
          </h1>
          <p className="text-body-lg mt-4 max-w-xl text-muted-foreground">{board.heroDescription}</p>
          <p className="mt-2 text-xs text-muted-foreground">
            {board.sessionLabel} is organised by{' '}
            <a href={GATE_ORGANISER.site} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">
              {GATE_ORGANISER.name}
            </a>
            .
          </p>

          {daysToExam !== null && (
            <div className="mt-6 flex flex-wrap items-stretch gap-3">
              <div className="flex items-center gap-4 rounded-2xl border border-border bg-card/90 px-4 py-3 shadow-sm backdrop-blur">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-sky-600 text-primary-foreground shadow">
                  <CalendarClock className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-2xl leading-none font-extrabold text-foreground tabular-nums">
                    {daysToExam}
                    <span className="ml-1.5 text-sm font-semibold text-muted-foreground">days to go</span>
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {board.boardExam.label}
                    {board.boardExam.isTentative ? ' (expected)' : ''}
                  </span>
                </span>
              </div>
              <div className="hidden items-center gap-3 rounded-2xl border border-dashed border-border px-4 py-3 sm:flex">
                <Sparkles className="h-5 w-5 text-amber-500" aria-hidden />
                <span className="text-xs text-muted-foreground">
                  Right now: <span className="block text-sm font-semibold text-foreground">{phase.title}</span>
                </span>
              </div>
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href={practiceHref}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition hover:-translate-y-0.5 hover:bg-primary/90"
            >
              <Target className="h-4 w-4" /> Start practising
            </Link>
            <Link
              href={gatePath(slug, 'mock-tests')}
              className="inline-flex h-12 items-center gap-2 rounded-full border border-primary/40 bg-card/80 px-5 text-sm font-semibold text-primary backdrop-blur transition hover:-translate-y-0.5 hover:bg-primary/10"
            >
              <ClipboardCheck className="h-4 w-4" /> Take a mock test
            </Link>
            <SharePageButton title={`${board.copy.heroTitle} preparation`} text={`Free ${board.label} syllabus, practice questions, mock tests and mind maps:`} url={absoluteUrl(gatePath(slug))} />
          </div>

          {chips.length > 0 && (
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="What's inside">
              {chips.map((c) => (
                <li key={c.label} className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-sm backdrop-blur">
                  <span className="text-secondary">{c.icon}</span>
                  <span className="font-bold text-foreground tabular-nums">{c.value.toLocaleString('en-IN')}</span>
                  <span className="text-muted-foreground">{c.label}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="min-w-0 lg:row-span-2">{notifications}</div>
      </div>
    </section>
  );
}

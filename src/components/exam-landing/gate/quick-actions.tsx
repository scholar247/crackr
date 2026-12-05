import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Calculator, ClipboardCheck, FileText, Flame, ListChecks, Network, Target, UserCheck } from 'lucide-react';
import { LandingSection } from '@/components/exam-landing/shared/section-header';
import type { CbseBoard } from '@/content/exams/cbse/types';
import { gatePath } from './paths';

interface Tile {
  href: string;
  icon: ReactNode;
  title: string;
  description: string;
  meta: string;
  gradient: string;
}

const plural = (n: number, noun: string) => `${n.toLocaleString('en-IN')} ${noun}${n === 1 ? '' : 's'}`;

// The GATE toolset as tiles: practice and mocks first, then revision, then the exam facts
// (pattern, calculator, eligibility). Empty tools say what's coming instead of a zero.
export function GateQuickActions({
  board,
  counts,
}: {
  board: CbseBoard;
  counts: { subjects: number; chapters: number; questions: number; mocks: number; mindMaps: number };
}) {
  const slug = board.examSlug;
  const c = board.shortLabel;
  const pattern = board.examPattern;
  const tiles: Tile[] = [
    {
      href: `${gatePath(slug, 'practice')}#find`,
      icon: <Target className="h-5 w-5" />,
      title: 'Topic-wise practice',
      description: 'GATE-level questions by subject and topic, each with a worked solution.',
      meta: counts.questions > 0 ? plural(counts.questions, 'question') : 'New questions being added',
      gradient: 'from-emerald-500 to-teal-600',
    },
    {
      href: gatePath(slug, 'mock-tests'),
      icon: <ClipboardCheck className="h-5 w-5" />,
      title: 'Mock tests',
      description: 'Timed 3-hour tests on the GATE pattern, scored with negative marks.',
      meta: counts.mocks > 0 ? `${plural(counts.mocks, 'mock')} ready` : 'Build a custom mock',
      gradient: 'from-fuchsia-500 to-pink-600',
    },
    {
      href: `${gatePath(slug, 'practice')}#daily`,
      icon: <Flame className="h-5 w-5" />,
      title: 'Question of the day',
      description: 'One GATE-level question every day to keep your streak going.',
      meta: 'Build your streak',
      gradient: 'from-orange-500 to-rose-500',
    },
    {
      href: gatePath(slug, 'mind-maps'),
      icon: <Network className="h-5 w-5" />,
      title: `${c} mind maps`,
      description: 'Revise a whole subject on one screen, with quizzes and flashcards.',
      meta: counts.mindMaps > 0 ? plural(counts.mindMaps, 'chapter') : 'Coming soon',
      gradient: 'from-violet-500 to-indigo-600',
    },
    {
      href: gatePath(slug, 'syllabus'),
      icon: <ListChecks className="h-5 w-5" />,
      title: `${c} syllabus`,
      description: `The official syllabus for ${board.sessionLabel}, topic by topic.`,
      meta: `${plural(counts.subjects, 'subject')} · ${plural(counts.chapters, 'chapter')}`,
      gradient: 'from-primary to-violet-600',
    },
    {
      href: gatePath(slug, 'paper-pattern'),
      icon: <FileText className="h-5 w-5" />,
      title: 'Exam pattern',
      description: 'Sections, MCQ / MSQ / NAT marking and a marks calculator.',
      meta: pattern ? `${pattern.totalQuestions} questions · ${pattern.totalMarks} marks` : 'Sections and marking',
      gradient: 'from-amber-500 to-orange-600',
    },
    {
      href: `${gatePath(slug, 'paper-pattern')}#calculator`,
      icon: <Calculator className="h-5 w-5" />,
      title: 'Marks calculator',
      description: 'Work out your raw marks from a mock or the answer key, with negative marking.',
      meta: 'Free tool',
      gradient: 'from-lime-500 to-green-600',
    },
    {
      href: gatePath(slug, 'eligibility'),
      icon: <UserCheck className="h-5 w-5" />,
      title: 'Eligibility',
      description: 'Who can apply, two-paper combinations and qualifying marks.',
      meta: 'No age limit',
      gradient: 'from-rose-500 to-pink-600',
    },
  ];

  return (
    <LandingSection id="resources">
      <div className="max-w-2xl">
        <p className="text-label-caps tracking-wider text-primary uppercase">Jump right in</p>
        <h2 className="text-headline-lg mt-1 text-foreground max-sm:text-2xl">Everything for {board.label} in one place</h2>
        <p className="text-body-md mt-2 text-muted-foreground">Topic practice, mocks and revision — plus the exam facts you need to plan.</p>
      </div>
      <ul className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {tiles.map((t) => (
          <li key={t.title}>
            <Link
              href={t.href}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-4 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none sm:p-5"
            >
              <span className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${t.gradient} text-white shadow-md transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3`}>{t.icon}</span>
              <h3 className="mt-3.5 text-[15px] leading-snug font-semibold text-foreground sm:text-base">{t.title}</h3>
              <p className="mt-1 line-clamp-2 flex-1 text-xs text-muted-foreground sm:text-sm">{t.description}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                {t.meta}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </LandingSection>
  );
}

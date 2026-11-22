import type { ReactNode } from 'react';
import type { Crumb } from '@/components/exam-landing/shared/breadcrumbs';
import { ExamNav, ExamPageShell } from '@/components/exam-landing/shared/exam-page-shell';
import type { CbseBoard } from '@/content/exams/cbse/types';
import { cbseNavItems, cbsePath, cbseSteps, type CbseNavKey } from './paths';
import { MobileDock } from './mobile-dock';
import { getCbseNavSubjects } from '@/server/services/exam-landing/cbse-links';

/** The CBSE section menu (Overview, Syllabus, Paper pattern…) for one class, with a "Subjects" mega-menu of every subject and chapter page. */
export async function CbseNav({ board, current }: { board: CbseBoard; current?: CbseNavKey }) {
  const subjects = await getCbseNavSubjects(board.examSlug);
  return <ExamNav label={`${board.label} sections`} items={cbseNavItems(board.examSlug)} current={current} menu={{ title: `${board.label} subjects`, subjects }} />;
}

// Frame for every CBSE inner page. `next` lists the sections to suggest at the bottom —
// defaults to every section except the current one, so each page links to all its siblings.
export function CbsePageShell({
  board,
  current,
  crumbs = [],
  next,
  dock = true,
  ...rest
}: {
  board: CbseBoard;
  /** The section this page belongs to; omitted for pages outside the section menu (subject and chapter hubs). */
  current?: CbseNavKey;
  /** Crumbs after Home › Exams › CBSE Class N › <current section> (or straight after the class without `current`). */
  crumbs?: Crumb[];
  next?: CbseNavKey[];
  eyebrow?: string;
  title: string;
  intro: ReactNode;
  aside?: ReactNode;
  compact?: boolean;
  /** Phone/tablet bottom bar (off where the page has its own bottom controls). */
  dock?: boolean;
  /** Buttons under the intro. */
  actions?: ReactNode;
  children: ReactNode;
}) {
  const steps = cbseSteps(board);
  const sectionLabel = current ? (cbseNavItems(board.examSlug).find((i) => i.key === current)?.label ?? '') : '';
  const nextKeys = next ?? (Object.keys(steps) as CbseNavKey[]).filter((k) => k !== current && k !== 'overview');

  return (
    <ExamPageShell
      {...rest}
      nav={<CbseNav board={board} current={current} />}
      sectionKey={current}
      dock={dock ? <MobileDock board={board} current={current} /> : undefined}
      crumbs={[
        { label: 'Home', href: '/' },
        { label: 'Exams', href: '/exams' },
        { label: board.label, href: cbsePath(board.examSlug) },
        ...(!current ? crumbs : crumbs.length ? [{ label: sectionLabel, href: steps[current].href }, ...crumbs] : [{ label: sectionLabel }]),
      ]}
      nextStepsTitle={`Continue your ${board.shortLabel} preparation`}
      nextSteps={nextKeys.map((k) => steps[k])}
    />
  );
}

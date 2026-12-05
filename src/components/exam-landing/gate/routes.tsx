import type { ExamLanding, ExamSubpage } from '@/components/exam-landing/registry';
import type { CbseBoard } from '@/content/exams/cbse/types';
import { getCbseLandingData } from '@/server/services/exam-landing/cbse';
import { getStreakSummary } from '@/server/services/daily-streak';
import { istDayKey } from '@/lib/ist-date';
// Shared, exam-agnostic inner pages (they read everything from the board config).
import { CbseSyllabusPage } from '../cbse/pages/syllabus-page';
import { CbsePracticePage } from '../cbse/pages/practice-page';
import { CbseNotesPage } from '../cbse/pages/notes-page';
import { CbseMockTestsPage } from '../cbse/pages/mock-tests-page';
import { samplePaperSubpage } from '../cbse/pages/sample-papers';
import { mindMapSubpage } from '../cbse/pages/mind-maps';
import { subjectHubSubpage } from '../cbse/pages/subject-hub';
import { CBSE_SECTIONS } from '../cbse/paths';
import { cbseMeta } from '../cbse/seo';
// GATE's own home and pages.
import { GateLanding } from './gate-landing';
import { GateExamPatternPage } from './pages/exam-pattern-page';
import { GateEligibilityPage } from './pages/eligibility-page';
import { GATE_SECTIONS, gatePath } from './paths';

// Landing + inner pages for one GATE paper (CSE, ECE…). The home page (with strategy and
// after-GATE sections), exam pattern and eligibility pages are GATE's own; syllabus,
// practice, notes, mocks, mind maps, papers and subject/chapter hubs are the shared board
// pages, so a fix there reaches every exam. Titles lead with what GATE aspirants search.
export function gateLanding(board: CbseBoard): ExamLanding {
  const slug = board.examSlug;
  const { label, session } = board;
  const path = (section?: Parameters<typeof gatePath>[1]) => gatePath(slug, section);

  const PAGES: Record<string, ExamSubpage> = {
    syllabus: {
      metadata: cbseMeta(path('syllabus'), `${label} Syllabus ${session}: Subject & Topic-wise (Official)`, `The official ${label} ${session} syllabus subject by subject and topic by topic, including General Aptitude and Engineering Mathematics, with topic-wise practice questions.`),
      render: async (exam, { userId }) => <CbseSyllabusPage data={await getCbseLandingData(exam, userId, board)} />,
    },
    'paper-pattern': {
      metadata: cbseMeta(path('paper-pattern'), `${label} Exam Pattern ${session}: Marking Scheme & Marks Calculator`, `${label} ${session} exam pattern: 65 questions, 100 marks, 3 hours. MCQ, MSQ and NAT marking, negative marking, section-wise marks and a free raw-marks calculator.`),
      render: async (exam, { userId }) => <GateExamPatternPage data={await getCbseLandingData(exam, userId, board)} />,
    },
    practice: {
      metadata: cbseMeta(path('practice'), `${label} Practice Questions: Topic-wise with Solutions`, `Practise ${label} questions subject by subject and topic by topic, each with a worked solution, plus a new GATE question every day.`),
      render: async (exam, { userId }) => {
        const [data, streak] = await Promise.all([getCbseLandingData(exam, userId, board), userId ? getStreakSummary(userId, exam.id) : Promise.resolve(null)]);
        return <CbsePracticePage data={data} today={istDayKey()} streak={streak} />;
      },
    },
    notes: {
      metadata: cbseMeta(path('notes'), `${label} Notes: Subject-wise Study Material`, `${label} notes for every subject: concept explanations, formulas and solved GATE-level examples mapped to the ${label} ${session} syllabus.`),
      render: async (exam, { userId }) => <CbseNotesPage data={await getCbseLandingData(exam, userId, board)} />,
    },
    'mock-tests': {
      metadata: cbseMeta(path('mock-tests'), `${label} Mock Tests ${session}: Free GATE-Pattern Test Series`, `Take free timed ${label} mock tests with GATE negative marking, build subject-wise tests and track your scores.`),
      render: async (exam, { userId }) => <CbseMockTestsPage data={await getCbseLandingData(exam, userId, board)} />,
    },
    eligibility: {
      metadata: cbseMeta(path('eligibility'), `${label} ${session} Eligibility Criteria & Qualifying Marks`, `Who can apply for ${label} ${session}: third-year and final-year students, no age limit, two-paper combinations, documents, and category-wise qualifying marks.`),
      render: async () => <GateEligibilityPage board={board} />,
    },
  };

  return {
    metadata: () =>
      cbseMeta(
        path(),
        `${label} ${session} Preparation: Syllabus, Practice, Mock Tests & Exam Pattern`,
        `Free ${label} ${session} preparation: official syllabus, topic-wise practice with solutions, GATE-pattern mock tests, the exam pattern and marks calculator, mind maps, eligibility, strategy and what comes after GATE.`,
        {
          image: {
            url: `/api/og/mind-map?${new URLSearchParams({ kind: 'exam', chapter: label, eyebrow: board.sessionLabel, topics: board.coreSubjects.replace(/ and /, ', ').split(', ').join('|') })}`,
            alt: `${board.copy.heroTitle} preparation: syllabus, practice, mock tests and mind maps`,
          },
        },
      ),
    render: async (exam, { userId }) => <GateLanding data={await getCbseLandingData(exam, userId, board)} />,
    subpage: (p) => {
      // Previous year papers stay off until there are some (board.hidePyqs).
      if (p[0] === 'sample-papers') return board.hidePyqs ? null : samplePaperSubpage(board, p.slice(1));
      if (p[0] === 'mind-maps') return mindMapSubpage(board, p.slice(1));
      if (p.length === 1 && PAGES[p[0]]) return PAGES[p[0]];
      // A subject can't take one of GATE's own section names.
      if ((GATE_SECTIONS as string[]).includes(p[0])) return null;
      return subjectHubSubpage(board, p);
    },
    sitemapPaths: () => [...CBSE_SECTIONS, ...GATE_SECTIONS],
  };
}

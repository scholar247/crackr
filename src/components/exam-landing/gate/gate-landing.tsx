import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { FaqSection } from '@/components/exam-landing/shared/faq-section';
import { JsonLd } from '@/components/exam-landing/shared/json-ld';
import { LandingSection, SectionHeader } from '@/components/exam-landing/shared/section-header';
import { NotificationBoard, type BoardNotice } from '@/components/notifications/notification-board';
import { NotificationContent } from '@/components/notifications/notification-content';
import { currentPhase } from '@/content/exams/cbse/types';
import type { CbseLandingData } from '@/server/services/exam-landing/cbse';
// Exam-agnostic pieces shared with the board landings.
import { CbseNav } from '../cbse/page-shell';
import { MindMapSpotlight } from '../cbse/mind-map-spotlight';
import { MobileDock } from '../cbse/mobile-dock';
import { SubjectResources } from '../cbse/subject-resources';
import { NotesGrid } from '../cbse/study-notes';
import { PrepRoadmap } from '../cbse/prep-roadmap';
import { FinalCta } from '../cbse/final-cta';
import { cbseSteps } from '../cbse/paths';
import { collectionPageJsonLd } from '../cbse/seo';
// GATE's own.
import { GateHero } from './hero';
import { GateQuickActions } from './quick-actions';
import { GateExamOverview } from './exam-overview';
import { AfterGate, GateStrategy } from './score-and-beyond';
import { PaperSwitcher } from './paper-switcher';
import { gatePath } from './paths';

// The GATE paper home. Order follows how an aspirant thinks: what's new and how long is
// left → jump into practice / mocks → what the exam is (facts, dates, MCQ/MSQ/NAT) →
// subjects → revision (mind maps, notes) → how to score → the year plan → what the score
// opens up → questions → the other GATE papers.
export function GateLanding({ data }: { data: CbseLandingData }) {
  const { board, subjects, stats, links } = data;
  const phase = currentPhase(board.roadmap);
  const steps = cbseSteps(board);
  const slug = board.examSlug;

  const notices: BoardNotice[] = data.notifications.map((n) => ({
    id: n.id,
    slug: n.slug,
    title: n.title,
    summary: n.summary,
    category: n.category,
    isImportant: n.isImportant,
    isNew: n.isNew,
    publishedAt: n.publishedAt.toISOString(),
    sourceUrl: n.sourceUrl,
    body: <NotificationContent markdown={n.content} />,
  }));

  return (
    <main id="top" className="scroll-mt-32 pb-20 lg:pb-0">
      <CbseNav board={board} current="overview" />
      <GateHero
        board={board}
        practiceHref={links.practice}
        phase={phase}
        stats={stats}
        mindMapCount={data.mindMapCount}
        daysToExam={data.daysToExam}
        notifications={<NotificationBoard notices={notices} title={`${board.label} notifications`} emptyText={board.copy.noticesEmpty} />}
      />

      <GateQuickActions
        board={board}
        counts={{
          subjects: stats.subjects,
          chapters: stats.chapters,
          questions: stats.mcqs,
          mocks: data.mocks.length,
          mindMaps: data.mindMapCount,
        }}
      />

      <GateExamOverview board={board} />
      <SubjectResources board={board} subjects={subjects} examPracticeHref={links.practice} />
      <MindMapSpotlight board={board} maps={data.featuredMindMaps} />

      {data.articles.length > 0 && (
        <LandingSection id="notes" muted>
          <SectionHeader
            eyebrow="Study material"
            icon={<BookOpen className="h-3.5 w-3.5" />}
            title={`Latest ${board.shortLabel} notes`}
            description={`Concept explanations and solved GATE-level examples, mapped to the ${board.shortLabel} syllabus.`}
            action={
              <Link href={gatePath(slug, 'notes')} className="text-label-caps flex items-center gap-1.5 tracking-wider text-primary uppercase hover:text-primary/80">
                All {board.shortLabel} notes <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            }
          />
          <div className="mt-8">
            <NotesGrid articles={data.articles.slice(0, 3)} classLabel={board.shortLabel} practiceHref={links.practice} />
          </div>
        </LandingSection>
      )}

      <GateStrategy board={board} />
      <PrepRoadmap board={board} current={phase} muted={false} />
      <AfterGate board={board} />
      <FaqSection title={`${board.label}: common questions`} faqs={board.faqs} />

      <section className="bg-background pb-10">
        <div className="mx-auto max-w-page px-4 sm:px-6 lg:px-8">
          <h2 className="text-sm font-semibold text-muted-foreground">Preparing for another GATE paper?</h2>
          <PaperSwitcher current={slug} className="mt-3" />
        </div>
      </section>

      <FinalCta practiceHref={links.practice} syllabusHref={gatePath(slug, 'syllabus')} line={board.copy.ctaLine} />

      <JsonLd
        data={collectionPageJsonLd({
          path: gatePath(slug),
          name: `${board.copy.heroTitle} Preparation`,
          description: board.heroDescription,
          items: (['syllabus', 'paper-pattern', 'practice', 'mock-tests', 'mind-maps', 'notes', 'eligibility', 'sample-papers'] as const)
            .filter((k) => steps[k])
            .map((k) => ({ name: steps[k].label, path: steps[k].href })),
        })}
      />

      <MobileDock board={board} current="overview" practiceHref={links.practice} hasMindMaps={data.mindMapCount > 0} newNotices={data.notifications.filter((n) => n.isNew).length} />
    </main>
  );
}

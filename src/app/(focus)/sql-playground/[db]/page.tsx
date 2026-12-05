import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { findSqlTemplate } from '@/lib/sql-playground/templates';
import { SqlPlayground } from '@/components/sql-playground/sql-playground';
import { AnnouncementBar } from '@/components/layout/announcement-bar';
import { MarketingNavbar } from '@/components/layout/marketing-navbar';

type Props = { params: Promise<{ db: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const template = findSqlTemplate((await params).db);
  return { title: template ? `${template.name} · SQL Playground` : 'SQL Playground' };
}

// Editor under the site's banner and main navbar (logo, links, account), filling the rest
// of the screen. Lives in the (focus) group for the auth guard without the app shell's
// sidebar, which would squeeze the editor.
export default async function SqlPlaygroundEditorPage({ params }: Props) {
  const template = findSqlTemplate((await params).db);
  if (!template) notFound();

  return (
    <div className="flex h-dvh flex-col overflow-hidden">
      <AnnouncementBar />
      <MarketingNavbar />
      <div className="min-h-0 flex-1">
        <SqlPlayground template={template} />
      </div>
    </div>
  );
}

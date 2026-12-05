import Link from 'next/link';
import { cn } from '@/lib/utils';
import { GATE_PAPERS } from '@/content/exams/gate/guidance';

// Tabs between the GATE papers we cover (CS, EC…). Students often compare papers or
// prepare for two, and each paper links to the others — good for discovery and SEO.
export function PaperSwitcher({ current, className }: { current: string; className?: string }) {
  return (
    <nav aria-label="GATE papers" className={cn('flex flex-wrap gap-2', className)}>
      {GATE_PAPERS.map((p) => {
        const active = p.slug === current;
        return (
          <Link
            key={p.slug}
            href={`/exams/${p.slug}`}
            aria-current={active ? 'page' : undefined}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition',
              active ? 'border-primary bg-primary text-primary-foreground shadow-sm' : 'border-border bg-card/80 text-foreground hover:border-primary/40',
            )}
          >
            <span className="font-mono text-xs font-bold">{p.code}</span>
            <span className={active ? 'opacity-90' : 'text-muted-foreground'}>{p.name}</span>
          </Link>
        );
      })}
    </nav>
  );
}

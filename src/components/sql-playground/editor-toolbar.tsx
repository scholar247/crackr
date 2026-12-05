'use client';

import { Copy, Eraser, LoaderCircle, Play, WandSparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Props {
  isRunning: boolean;
  modKey: string;
  onRun: () => void;
  onFormat: () => void;
  onCopy: () => void;
  onClear: () => void;
}

// Editor actions, shown at the right of the playground header: secondary actions as quiet
// buttons (labels from xl, icons with tooltips below), then Run as the one primary action.
export function EditorActions({ isRunning, modKey, onRun, onFormat, onCopy, onClear }: Props) {
  const secondary = [
    { label: 'Format', title: 'Format query (Shift+Alt+F)', icon: WandSparkles, onClick: onFormat },
    { label: 'Copy', title: 'Copy query', icon: Copy, onClick: onCopy },
    { label: 'Clear', title: 'Clear the editor', icon: Eraser, onClick: onClear },
  ];

  return (
    <div className="flex items-center gap-1">
      {secondary.map(({ label, title, icon: Icon, onClick }) => (
        <Button key={label} variant="ghost" size="sm" onClick={onClick} title={title} aria-label={title} className="px-2 text-muted-foreground hover:text-foreground xl:px-3">
          <Icon className="!h-3.5 !w-3.5" />
          <span className="hidden xl:inline">{label}</span>
        </Button>
      ))}

      <Button size="sm" onClick={onRun} disabled={isRunning} title={`Run (${modKey}+Enter) — runs only the selection if there is one`} className="ml-1 min-w-24 gap-1.5 shadow-sm">
        {isRunning ? <LoaderCircle className="!h-3.5 !w-3.5 animate-spin" /> : <Play className="!h-3.5 !w-3.5" fill="currentColor" />}
        {isRunning ? 'Running…' : 'Run'}
        <kbd className="ml-0.5 hidden rounded bg-primary-foreground/15 px-1 font-mono text-[10px] sm:inline">{modKey}↵</kbd>
      </Button>
    </div>
  );
}

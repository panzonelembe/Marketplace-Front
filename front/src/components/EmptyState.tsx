import { Satellite } from 'lucide-react';
import type { ReactNode } from 'react';

interface EmptyStateProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export function EmptyState({ title, description, children }: EmptyStateProps) {
  return (
    <div className="glass mx-auto flex w-full max-w-xl flex-col items-center gap-4 rounded-3xl px-6 py-12 text-center">
      <div className="relative grid size-28 place-items-center" aria-hidden="true">
        <span className="absolute inset-0 rounded-full border border-dashed border-cyan-500/40 animate-spin-slow" />
        <Satellite className="size-12 animate-drift text-cyan-ink" strokeWidth={1.5} />
      </div>
      <h3 className="font-display text-2xl font-semibold text-text">{title}</h3>
      <p className="max-w-md text-muted">{description}</p>
      {children}
    </div>
  );
}

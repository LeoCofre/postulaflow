import type { Priority } from '../types/job';

interface PriorityBadgeProps {
  priority: Priority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  if (priority === 'Alta') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--error)]">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--error)]" />
        Alta
      </span>
    );
  }
  if (priority === 'Media') {
    return (
      <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--warning)]">
        <span className="w-1.5 h-1.5 rounded-full bg-[var(--warning)]" />
        Media
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--muted-foreground)]">
      <span className="w-1.5 h-1.5 rounded-full bg-[var(--muted-foreground)]" />
      Baja
    </span>
  );
}

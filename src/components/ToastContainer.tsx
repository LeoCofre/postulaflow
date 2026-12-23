import type { ToastMessage } from '../types/job';

interface ToastContainerProps {
  toasts: ToastMessage[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="toast-enter pointer-events-auto px-3.5 py-2.5 rounded-lg bg-[var(--card)] border border-[var(--border)] shadow-lg text-xs font-medium text-[var(--foreground)] flex items-center gap-2"
        >
          <span
            className="w-2 h-2 rounded-full shrink-0"
            style={{
              background:
                t.variant === 'error' ? 'var(--error)' : 'var(--success)',
            }}
          />
          <span>{t.text}</span>
        </div>
      ))}
    </div>
  );
}

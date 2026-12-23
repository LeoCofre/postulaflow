import { useState } from 'react';
import { STATUSES } from '../data/seed';
import type { JobApplication, JobStatus } from '../types/job';
import { avatarColor, formatDate } from '../utils/format';
import { PriorityBadge } from './PriorityBadge';

interface KanbanBoardProps {
  jobs: JobApplication[];
  onEditJob: (job: JobApplication) => void;
  onUpdateStatus: (id: string, status: JobStatus) => void;
  onMoveByStep: (id: string, dir: -1 | 1) => void;
}

export function KanbanBoard({
  jobs,
  onEditJob,
  onUpdateStatus,
  onMoveByStep,
}: KanbanBoardProps) {
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [overStatus, setOverStatus] = useState<JobStatus | null>(null);

  return (
    <main className="kanban-scroll overflow-x-auto pb-2">
      <div className="grid grid-flow-col auto-cols-[minmax(256px,1fr)] gap-3 items-start">
        {STATUSES.map((status, colIndex) => {
          const colJobs = jobs.filter((j) => j.status === status.id);
          const isOver = overStatus === status.id;

          return (
            <section
              key={status.id}
              className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-2.5 flex flex-col gap-2.5 min-w-0"
            >
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ background: status.dot }}
                  />
                  <h2 className="text-xs font-semibold truncate">
                    {status.label}
                  </h2>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[var(--background)] border border-[var(--card-border)] text-xs font-medium tabular-nums text-[var(--muted-foreground)]">
                  {colJobs.length}
                </span>
              </div>

              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = 'move';
                  setOverStatus(status.id);
                }}
                onDragLeave={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                    setOverStatus((prev) =>
                      prev === status.id ? null : prev,
                    );
                  }
                }}
                onDrop={(e) => {
                  e.preventDefault();
                  const id = e.dataTransfer.getData('text/plain') || draggedId;
                  setOverStatus(null);
                  setDraggedId(null);
                  if (id) onUpdateStatus(id, status.id);
                }}
                className={`kanban-col space-y-2 rounded-lg transition-colors ${
                  isOver ? 'drag-over' : ''
                }`}
              >
                {colJobs.length ? (
                  colJobs.map((job) => {
                    const visibleTags = (job.tags || []).slice(0, 3);
                    const extraCount = (job.tags || []).length - visibleTags.length;

                    return (
                      <article
                        key={job.id}
                        draggable
                        onClick={() => onEditJob(job)}
                        onDragStart={(e) => {
                          setDraggedId(job.id);
                          e.dataTransfer.effectAllowed = 'move';
                          e.dataTransfer.setData('text/plain', job.id);
                        }}
                        onDragEnd={() => {
                          setDraggedId(null);
                          setOverStatus(null);
                        }}
                        className={`bg-[var(--background)] border border-[var(--border)] rounded-lg p-3 space-y-2.5 cursor-grab active:cursor-grabbing hover:border-[var(--primary)]/60 transition shadow-sm ${
                          draggedId === job.id ? 'dragging' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-semibold text-white shrink-0"
                            style={{ background: avatarColor(job.company) }}
                          >
                            {(job.company || '?').charAt(0).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-xs font-semibold truncate">
                              {job.company}
                            </h3>
                            <p className="text-xs text-[var(--muted-foreground)] truncate">
                              {job.role}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="px-2 py-0.5 rounded-full bg-[var(--card)] border border-[var(--card-border)] text-[var(--muted-foreground)]">
                            {job.modality}
                          </span>
                          <PriorityBadge priority={job.priority} />
                        </div>

                        {job.salary && (
                          <div className="text-xs font-medium tabular-nums text-[var(--foreground)] truncate">
                            {job.salary}
                          </div>
                        )}

                        {visibleTags.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {visibleTags.map((tag) => (
                              <span
                                key={tag}
                                className="px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--card-border)] text-xs text-[var(--muted-foreground)]"
                              >
                                {tag}
                              </span>
                            ))}
                            {extraCount > 0 && (
                              <span className="px-1.5 py-0.5 text-xs text-[var(--muted-foreground)]">
                                +{extraCount}
                              </span>
                            )}
                          </div>
                        )}

                        <div
                          className="flex items-center justify-between pt-2 border-t border-[var(--card-border)] text-xs text-[var(--muted-foreground)]"
                        >
                          <span className="tabular-nums">
                            {formatDate(job.date)}
                          </span>
                          <div
                            className="flex items-center gap-1"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {colIndex > 0 && (
                              <button
                                type="button"
                                onClick={() => onMoveByStep(job.id, -1)}
                                title={`Mover a ${STATUSES[colIndex - 1].label}`}
                                aria-label={`Mover a ${STATUSES[colIndex - 1].label}`}
                                className="p-1 rounded hover:bg-[var(--card)] hover:text-[var(--foreground)] cursor-pointer"
                              >
                                ←
                              </button>
                            )}
                            {colIndex < STATUSES.length - 1 && (
                              <button
                                type="button"
                                onClick={() => onMoveByStep(job.id, 1)}
                                title={`Mover a ${STATUSES[colIndex + 1].label}`}
                                aria-label={`Mover a ${STATUSES[colIndex + 1].label}`}
                                className="p-1 rounded hover:bg-[var(--card)] hover:text-[var(--foreground)] cursor-pointer"
                              >
                                →
                              </button>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })
                ) : (
                  <div className="py-8 px-3 text-center rounded-lg border border-dashed border-[var(--card-border)] text-xs text-[var(--muted-foreground)]">
                    Arrastra tarjetas aquí
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>

      <p className="text-xs text-[var(--muted-foreground)] mt-2 hidden sm:block">
        Tip: Arrastra las tarjetas entre columnas para actualizar su estado, o
        usa las flechas rápidas dentro de cada tarjeta. Atajos:{' '}
        <kbd className="px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] font-mono">
          N
        </kbd>{' '}
        nueva ·{' '}
        <kbd className="px-1.5 py-0.5 rounded bg-[var(--card)] border border-[var(--border)] font-mono">
          /
        </kbd>{' '}
        buscar.
      </p>
    </main>
  );
}

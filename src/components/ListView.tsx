import { useMemo, useState } from 'react';
import { STATUS_MAP, STATUSES } from '../data/seed';
import type {
  JobApplication,
  JobStatus,
  Priority,
  SortDirection,
  SortField,
} from '../types/job';
import { avatarColor, formatDate } from '../utils/format';
import { PriorityBadge } from './PriorityBadge';

interface ListViewProps {
  jobs: JobApplication[];
  onEditJob: (job: JobApplication) => void;
  onUpdateStatus: (id: string, status: JobStatus) => void;
}

const PRIORITY_WEIGHT: Record<Priority, number> = {
  Alta: 3,
  Media: 2,
  Baja: 1,
};

export function ListView({ jobs, onEditJob, onUpdateStatus }: ListViewProps) {
  const [sortBy, setSortBy] = useState<SortField>('date');
  const [sortDir, setSortDir] = useState<SortDirection>('desc');

  const sortedJobs = useMemo(() => {
    const dir = sortDir === 'asc' ? 1 : -1;
    return [...jobs].sort((a, b) => {
      if (sortBy === 'priority') {
        return (PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority]) * dir;
      }
      if (sortBy === 'company') {
        return (a.company || '').localeCompare(b.company || '') * dir;
      }
      if (sortBy === 'status') {
        return (
          (STATUS_MAP[a.status]?.label || '').localeCompare(
            STATUS_MAP[b.status]?.label || '',
          ) * dir
        );
      }
      return (a.date || '').localeCompare(b.date || '') * dir;
    });
  }, [jobs, sortBy, sortDir]);

  const handleSort = (field: SortField) => {
    if (sortBy === field) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setSortDir(field === 'date' || field === 'priority' ? 'desc' : 'asc');
    }
  };

  return (
    <main>
      <div className="bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden">
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[var(--border)] text-[var(--muted-foreground)]">
                <th
                  onClick={() => handleSort('company')}
                  className="py-3 px-4 font-medium cursor-pointer hover:text-[var(--foreground)]"
                >
                  Empresa / Puesto
                </th>
                <th className="py-3 px-3 font-medium">Modalidad</th>
                <th
                  onClick={() => handleSort('priority')}
                  className="py-3 px-3 font-medium cursor-pointer hover:text-[var(--foreground)]"
                >
                  Prioridad
                </th>
                <th className="py-3 px-3 font-medium">Rango salarial</th>
                <th
                  onClick={() => handleSort('date')}
                  className="py-3 px-3 font-medium cursor-pointer hover:text-[var(--foreground)]"
                >
                  Fecha
                </th>
                <th
                  onClick={() => handleSort('status')}
                  className="py-3 px-3 font-medium cursor-pointer hover:text-[var(--foreground)]"
                >
                  Estado
                </th>
                <th className="py-3 px-4 font-medium text-right">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--card-border)]">
              {sortedJobs.map((job) => (
                <tr
                  key={job.id}
                  className="hover:bg-[var(--background)]/60 transition"
                >
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="w-7 h-7 rounded-md flex items-center justify-center text-xs font-semibold text-white shrink-0"
                        style={{ background: avatarColor(job.company) }}
                      >
                        {(job.company || '?').charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold">{job.company}</div>
                        <div className="text-[var(--muted-foreground)]">
                          {job.role}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded-full bg-[var(--background)] border border-[var(--card-border)] text-[var(--muted-foreground)]">
                      {job.modality}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <PriorityBadge priority={job.priority} />
                  </td>
                  <td className="py-3 px-3 tabular-nums">
                    {job.salary || '—'}
                  </td>
                  <td className="py-3 px-3 tabular-nums text-[var(--muted-foreground)]">
                    {formatDate(job.date)}
                  </td>
                  <td className="py-3 px-3">
                    <select
                      value={job.status}
                      onChange={(e) =>
                        onUpdateStatus(job.id, e.target.value as JobStatus)
                      }
                      aria-label={`Estado de ${job.company}`}
                      className="px-2 py-1 rounded-md bg-[var(--background)] border border-[var(--border)] text-xs cursor-pointer"
                    >
                      {STATUSES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => onEditJob(job)}
                      className="px-2.5 py-1 rounded-md border border-[var(--border)] hover:bg-[var(--secondary)] font-medium cursor-pointer"
                    >
                      Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="md:hidden divide-y divide-[var(--card-border)]">
          {sortedJobs.map((job) => (
            <div key={job.id} className="p-3.5 space-y-2 text-xs">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-semibold truncate">{job.company}</div>
                  <div className="text-[var(--muted-foreground)] truncate">
                    {job.role}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onEditJob(job)}
                  className="px-2.5 py-1 rounded-md border border-[var(--border)] shrink-0 cursor-pointer"
                >
                  Editar
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded-full bg-[var(--background)] border border-[var(--card-border)] text-[var(--muted-foreground)]">
                  {job.modality}
                </span>
                <PriorityBadge priority={job.priority} />
                <span className="text-[var(--muted-foreground)] tabular-nums ml-auto">
                  {formatDate(job.date)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="tabular-nums font-medium truncate">
                  {job.salary || '—'}
                </span>
                <select
                  value={job.status}
                  onChange={(e) =>
                    onUpdateStatus(job.id, e.target.value as JobStatus)
                  }
                  aria-label={`Estado de ${job.company}`}
                  className="px-2 py-1 rounded-md bg-[var(--background)] border border-[var(--border)] text-xs"
                >
                  {STATUSES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>

        {!sortedJobs.length && (
          <div className="py-12 text-center text-xs text-[var(--muted-foreground)]">
            No hay postulaciones que coincidan con tu búsqueda.
          </div>
        )}
      </div>
    </main>
  );
}

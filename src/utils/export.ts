import { STATUS_MAP } from '../data/seed';
import type { JobApplication, JobStatus, Modality, Priority } from '../types/job';
import { uid } from './format';

function downloadFile(content: string, filename: string, type: string): void {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function exportJobsAsCsv(jobs: JobApplication[]): void {
  const headers = [
    'Empresa',
    'Puesto',
    'Estado',
    'Modalidad',
    'Prioridad',
    'Salario',
    'Ubicación',
    'Fecha',
    'Tecnologías',
    'Link',
    'Notas',
  ];
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = jobs.map((j) =>
    [
      j.company,
      j.role,
      STATUS_MAP[j.status]?.label ?? j.status,
      j.modality,
      j.priority,
      j.salary,
      j.location,
      j.date,
      (j.tags || []).join('; '),
      j.url,
      j.notes,
    ]
      .map(esc)
      .join(','),
  );
  downloadFile(
    '\uFEFF' + [headers.join(','), ...rows].join('\n'),
    'postulaflow.csv',
    'text/csv;charset=utf-8',
  );
}

export function exportJobsAsJson(jobs: JobApplication[]): void {
  downloadFile(
    JSON.stringify(jobs, null, 2),
    'postulaflow-backup.json',
    'application/json',
  );
}

const VALID_MODALITIES: Modality[] = ['Remoto', 'Híbrido', 'Presencial'];
const VALID_PRIORITIES: Priority[] = ['Alta', 'Media', 'Baja'];

export function parseImportedJobs(rawText: string): JobApplication[] {
  const parsed: unknown = JSON.parse(rawText);
  if (!Array.isArray(parsed)) {
    throw new Error('Formato JSON inválido');
  }
  return parsed
    .filter(
      (item): item is Record<string, unknown> =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as Record<string, unknown>).company === 'string' &&
        typeof (item as Record<string, unknown>).role === 'string',
    )
    .map((item) => {
      const status =
        typeof item.status === 'string' && item.status in STATUS_MAP
          ? (item.status as JobStatus)
          : 'saved';
      const modality = VALID_MODALITIES.includes(item.modality as Modality)
        ? (item.modality as Modality)
        : 'Remoto';
      const priority = VALID_PRIORITIES.includes(item.priority as Priority)
        ? (item.priority as Priority)
        : 'Media';
      return {
        id: typeof item.id === 'string' && item.id ? item.id : uid(),
        company: String(item.company).trim(),
        role: String(item.role).trim(),
        status,
        modality,
        priority,
        salary: String(item.salary ?? ''),
        location: String(item.location ?? ''),
        url: String(item.url ?? ''),
        tags: Array.isArray(item.tags)
          ? item.tags.map((t) => String(t).trim()).filter(Boolean)
          : [],
        date: String(item.date ?? ''),
        notes: String(item.notes ?? ''),
      };
    });
}

import { X } from 'lucide-react';
import { type FormEvent, useEffect, useRef, useState } from 'react';
import { STATUSES } from '../data/seed';
import type { JobApplication, JobStatus, Modality, Priority } from '../types/job';
import { todayIso, uid } from '../utils/format';

interface JobModalProps {
  open: boolean;
  editingJob: JobApplication | null;
  onClose: () => void;
  onSave: (job: JobApplication, isEditing: boolean) => void;
  onDelete: (id: string) => void;
}

export function JobModal({
  open,
  editingJob,
  onClose,
  onSave,
  onDelete,
}: JobModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const companyRef = useRef<HTMLInputElement>(null);

  const [company, setCompany] = useState(editingJob?.company ?? '');
  const [role, setRole] = useState(editingJob?.role ?? '');
  const [status, setStatus] = useState<JobStatus>(editingJob?.status ?? 'saved');
  const [modality, setModality] = useState<Modality>(
    editingJob?.modality ?? 'Remoto',
  );
  const [priority, setPriority] = useState<Priority>(
    editingJob?.priority ?? 'Media',
  );
  const [salary, setSalary] = useState(editingJob?.salary ?? '');
  const [date, setDate] = useState(editingJob?.date ?? todayIso());
  const [location, setLocation] = useState(editingJob?.location ?? '');
  const [url, setUrl] = useState(editingJob?.url ?? '');
  const [tagsText, setTagsText] = useState((editingJob?.tags ?? []).join(', '));
  const [notes, setNotes] = useState(editingJob?.notes ?? '');
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
      window.setTimeout(() => companyRef.current?.focus(), 30);
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanCompany = company.trim();
    const cleanRole = role.trim();
    if (!cleanCompany || !cleanRole) return;

    const payload: JobApplication = {
      id: editingJob?.id ?? uid(),
      company: cleanCompany,
      role: cleanRole,
      status,
      modality,
      priority,
      salary: salary.trim(),
      date,
      location: location.trim(),
      url: url.trim(),
      tags: tagsText
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      notes: notes.trim(),
    };
    onSave(payload, Boolean(editingJob));
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      className="w-[calc(100%-1.5rem)] max-w-lg rounded-xl bg-[var(--card)] text-[var(--foreground)] border border-[var(--border)] shadow-2xl p-0 m-auto"
    >
      <form onSubmit={handleSubmit} className="flex flex-col max-h-[88vh]">
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border)] shrink-0">
          <h2 className="text-sm font-semibold">
            {editingJob ? 'Editar postulación' : 'Nueva postulación'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="p-1.5 rounded-md text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--secondary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 space-y-3 overflow-y-auto text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="font-medium text-[var(--muted-foreground)]">
                Empresa *
              </span>
              <input
                ref={companyRef}
                required
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Ej. Mercado Libre"
                className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/40"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-medium text-[var(--muted-foreground)]">
                Puesto *
              </span>
              <input
                required
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="Ej. Frontend Developer"
                className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/40"
              />
            </label>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <label className="block space-y-1">
              <span className="font-medium text-[var(--muted-foreground)]">
                Estado
              </span>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as JobStatus)}
                className="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]"
              >
                {STATUSES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block space-y-1">
              <span className="font-medium text-[var(--muted-foreground)]">
                Modalidad
              </span>
              <select
                value={modality}
                onChange={(e) => setModality(e.target.value as Modality)}
                className="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]"
              >
                <option value="Remoto">Remoto</option>
                <option value="Híbrido">Híbrido</option>
                <option value="Presencial">Presencial</option>
              </select>
            </label>
            <label className="block space-y-1 col-span-2 sm:col-span-1">
              <span className="font-medium text-[var(--muted-foreground)]">
                Prioridad
              </span>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as Priority)}
                className="w-full px-2.5 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]"
              >
                <option value="Alta">Alta</option>
                <option value="Media">Media</option>
                <option value="Baja">Baja</option>
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="font-medium text-[var(--muted-foreground)]">
                Rango salarial
              </span>
              <input
                type="text"
                value={salary}
                onChange={(e) => setSalary(e.target.value)}
                placeholder="Ej. $2.000 - $2.800 USD"
                className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-medium text-[var(--muted-foreground)]">
                Fecha
              </span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="block space-y-1">
              <span className="font-medium text-[var(--muted-foreground)]">
                Ubicación
              </span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ej. Santiago / LATAM"
                className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]"
              />
            </label>
            <label className="block space-y-1">
              <span className="font-medium text-[var(--muted-foreground)]">
                Link de la oferta
              </span>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]"
              />
            </label>
          </div>

          <label className="block space-y-1">
            <span className="font-medium text-[var(--muted-foreground)]">
              Tecnologías (separadas por coma)
            </span>
            <input
              type="text"
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              placeholder="React, TypeScript, Next.js, Tailwind"
              className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)]"
            />
          </label>

          <label className="block space-y-1">
            <span className="font-medium text-[var(--muted-foreground)]">
              Notas / Próximo paso
            </span>
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contacto del reclutador, fecha de entrevista, feedback..."
              className="w-full px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] text-[var(--foreground)] resize-none"
            />
          </label>
        </div>

        <div className="flex items-center justify-between gap-2 px-4 py-3 border-t border-[var(--border)] shrink-0">
          {editingJob && (
            <div className="flex items-center gap-2">
              {!confirmingDelete ? (
                <button
                  type="button"
                  onClick={() => setConfirmingDelete(true)}
                  className="px-3 py-2 rounded-lg text-xs font-medium text-[var(--error)] hover:bg-[var(--secondary)] cursor-pointer"
                >
                  Eliminar
                </button>
              ) : (
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-[var(--muted-foreground)]">
                    ¿Seguro?
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onDelete(editingJob.id);
                      onClose();
                    }}
                    className="px-2.5 py-1 rounded-md bg-[var(--error)] text-white font-medium cursor-pointer"
                  >
                    Sí
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingDelete(false)}
                    className="px-2 py-1 rounded-md border border-[var(--border)] cursor-pointer"
                  >
                    No
                  </button>
                </div>
              )}
            </div>
          )}

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-2 rounded-lg border border-[var(--border)] text-xs font-medium hover:bg-[var(--secondary)] cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-medium hover:opacity-90 cursor-pointer"
            >
              Guardar
            </button>
          </div>
        </div>
      </form>
    </dialog>
  );
}

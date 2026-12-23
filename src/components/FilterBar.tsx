import { Search } from 'lucide-react';
import type { RefObject } from 'react';
import type { Modality, Priority } from '../types/job';

interface FilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  modality: Modality | '';
  onModalityChange: (value: Modality | '') => void;
  priority: Priority | '';
  onPriorityChange: (value: Priority | '') => void;
  hasFilters: boolean;
  onClear: () => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
}

export function FilterBar({
  search,
  onSearchChange,
  modality,
  onModalityChange,
  priority,
  onPriorityChange,
  hasFilters,
  onClear,
  searchInputRef,
}: FilterBarProps) {
  return (
    <section className="flex flex-col sm:flex-row sm:items-center gap-2">
      <div className="relative flex-1 min-w-0">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] pointer-events-none w-3.5 h-3.5"
          aria-hidden="true"
        />
        <input
          ref={searchInputRef}
          type="search"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar empresa, rol o tecnología... (atajo: /)"
          className="w-full pl-9 pr-3 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--foreground)] placeholder:text-[var(--placeholder)] focus:outline-none focus:ring-2 focus:ring-[var(--primary)]/40"
        />
      </div>
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        <select
          value={modality}
          onChange={(e) => onModalityChange(e.target.value as Modality | '')}
          aria-label="Filtrar por modalidad"
          className="px-2.5 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--foreground)] focus:outline-none cursor-pointer"
        >
          <option value="">Modalidad: Todas</option>
          <option value="Remoto">Remoto</option>
          <option value="Híbrido">Híbrido</option>
          <option value="Presencial">Presencial</option>
        </select>
        <select
          value={priority}
          onChange={(e) => onPriorityChange(e.target.value as Priority | '')}
          aria-label="Filtrar por prioridad"
          className="px-2.5 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs text-[var(--foreground)] focus:outline-none cursor-pointer"
        >
          <option value="">Prioridad: Todas</option>
          <option value="Alta">Alta</option>
          <option value="Media">Media</option>
          <option value="Baja">Baja</option>
        </select>
        {hasFilters && (
          <button
            type="button"
            onClick={onClear}
            className="px-2.5 py-2 rounded-lg border border-[var(--border)] text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] hover:bg-[var(--card)] whitespace-nowrap cursor-pointer"
          >
            Limpiar
          </button>
        )}
      </div>
    </section>
  );
}

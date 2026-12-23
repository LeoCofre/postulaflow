import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEMO_JOBS, STATUS_MAP, STATUSES } from '../data/seed';
import type {
  JobApplication,
  JobStatus,
  Modality,
  Priority,
  ThemeMode,
  ToastMessage,
} from '../types/job';
import { uid } from '../utils/format';
import { loadJobs, loadTheme, saveJobs, saveTheme } from '../utils/storage';

export function useJobStore() {
  const [jobs, setJobs] = useState<JobApplication[]>(() => loadJobs());
  const [theme, setTheme] = useState<ThemeMode>(() => loadTheme());
  const [search, setSearch] = useState('');
  const [modalityFilter, setModalityFilter] = useState<Modality | ''>('');
  const [priorityFilter, setPriorityFilter] = useState<Priority | ''>('');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveJobs(jobs);
  }, [jobs]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);

  const showToast = useCallback(
    (text: string, variant: 'success' | 'error' = 'success') => {
      const id = uid();
      setToasts((prev) => [...prev, { id, text, variant }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2500);
    },
    [],
  );

  const filteredJobs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return jobs.filter((j) => {
      if (modalityFilter && j.modality !== modalityFilter) return false;
      if (priorityFilter && j.priority !== priorityFilter) return false;
      if (q) {
        const hay = [j.company, j.role, j.location, j.notes, ...(j.tags || [])]
          .join(' ')
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [jobs, search, modalityFilter, priorityFilter]);

  const kpis = useMemo(() => {
    const total = jobs.length;
    const saved = jobs.filter((j) => j.status === 'saved').length;
    const sent = jobs.filter((j) => j.status !== 'saved').length;
    const responded = jobs.filter((j) =>
      ['interview', 'challenge', 'offer'].includes(j.status),
    ).length;
    const active = jobs.filter((j) =>
      ['interview', 'challenge'].includes(j.status),
    ).length;
    const offers = jobs.filter((j) => j.status === 'offer').length;
    const rate = sent > 0 ? Math.round((responded / sent) * 100) : 0;
    return { total, saved, sent, responded, active, offers, rate };
  }, [jobs]);

  const upsertJob = useCallback(
    (payload: JobApplication, isEditing: boolean) => {
      setJobs((prev) => {
        if (isEditing) {
          return prev.map((j) => (j.id === payload.id ? payload : j));
        }
        return [payload, ...prev];
      });
      showToast(
        isEditing
          ? `Actualizada: ${payload.company}`
          : `Añadida: ${payload.company}`,
      );
    },
    [showToast],
  );

  const deleteJob = useCallback(
    (id: string) => {
      setJobs((prev) => {
        const target = prev.find((j) => j.id === id);
        if (target) showToast(`Eliminada: ${target.company}`);
        return prev.filter((j) => j.id !== id);
      });
    },
    [showToast],
  );

  const updateJobStatus = useCallback(
    (id: string, newStatus: JobStatus) => {
      setJobs((prev) => {
        const target = prev.find((j) => j.id === id);
        if (!target || target.status === newStatus) return prev;
        showToast(`${target.company} → ${STATUS_MAP[newStatus].label}`);
        return prev.map((j) => (j.id === id ? { ...j, status: newStatus } : j));
      });
    },
    [showToast],
  );

  const moveJobByStep = useCallback(
    (id: string, dir: -1 | 1) => {
      const target = jobs.find((j) => j.id === id);
      if (!target) return;
      const idx = STATUSES.findIndex((s) => s.id === target.status);
      const next = STATUSES[idx + dir];
      if (!next) return;
      updateJobStatus(id, next.id);
    },
    [jobs, updateJobStatus],
  );

  const replaceAllJobs = useCallback(
    (nextJobs: JobApplication[], message: string) => {
      setJobs(nextJobs);
      showToast(message);
    },
    [showToast],
  );

  const resetDemo = useCallback(() => {
    setJobs(structuredClone(DEMO_JOBS));
    showToast('Datos de demostración restaurados');
  }, [showToast]);

  const clearFilters = useCallback(() => {
    setSearch('');
    setModalityFilter('');
    setPriorityFilter('');
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return {
    jobs,
    filteredJobs,
    kpis,
    theme,
    toggleTheme,
    search,
    setSearch,
    modalityFilter,
    setModalityFilter,
    priorityFilter,
    setPriorityFilter,
    hasFilters: Boolean(search || modalityFilter || priorityFilter),
    clearFilters,
    upsertJob,
    deleteJob,
    updateJobStatus,
    moveJobByStep,
    replaceAllJobs,
    resetDemo,
    toasts,
    showToast,
  };
}

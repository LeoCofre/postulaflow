import { useCallback, useEffect, useRef, useState } from 'react';
import { AnalyticsView } from './components/AnalyticsView';
import { FilterBar } from './components/FilterBar';
import { Header } from './components/Header';
import { JobModal } from './components/JobModal';
import { KanbanBoard } from './components/KanbanBoard';
import { KpiStrip } from './components/KpiStrip';
import { ListView } from './components/ListView';
import { ToastContainer } from './components/ToastContainer';
import { useJobStore } from './hooks/useJobStore';
import type { JobApplication, ViewMode } from './types/job';
import {
  exportJobsAsCsv,
  exportJobsAsJson,
  parseImportedJobs,
} from './utils/export';

export function App() {
  const store = useJobStore();
  const [view, setView] = useState<ViewMode>('kanban');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingJob, setEditingJob] = useState<JobApplication | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const openNewModal = useCallback(() => {
    setEditingJob(null);
    setModalOpen(true);
  }, []);

  const openEditModal = useCallback((job: JobApplication) => {
    setEditingJob(job);
    setModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || modalOpen) {
        return;
      }
      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        openNewModal();
      } else if (e.key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, openNewModal]);

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = parseImportedJobs(String(reader.result ?? ''));
        store.replaceAllJobs(
          imported,
          `Importadas ${imported.length} postulaciones`,
        );
      } catch {
        store.showToast('No se pudo leer el archivo JSON', 'error');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-4 sm:py-5 space-y-4">
      <Header
        view={view}
        onViewChange={setView}
        theme={store.theme}
        onToggleTheme={store.toggleTheme}
        onNewJob={openNewModal}
        onExportCsv={() => {
          exportJobsAsCsv(store.jobs);
          store.showToast('CSV exportado correctamente');
        }}
        onExportJson={() => {
          exportJobsAsJson(store.jobs);
          store.showToast('Respaldo JSON descargado');
        }}
        onImportJson={handleImportJson}
        onResetDemo={store.resetDemo}
      />

      <KpiStrip
        total={store.kpis.total}
        saved={store.kpis.saved}
        sent={store.kpis.sent}
        active={store.kpis.active}
        responded={store.kpis.responded}
        rate={store.kpis.rate}
        offers={store.kpis.offers}
      />

      <FilterBar
        search={store.search}
        onSearchChange={store.setSearch}
        modality={store.modalityFilter}
        onModalityChange={store.setModalityFilter}
        priority={store.priorityFilter}
        onPriorityChange={store.setPriorityFilter}
        hasFilters={store.hasFilters}
        onClear={store.clearFilters}
        searchInputRef={searchInputRef}
      />

      {view === 'kanban' && (
        <KanbanBoard
          jobs={store.filteredJobs}
          onEditJob={openEditModal}
          onUpdateStatus={store.updateJobStatus}
          onMoveByStep={store.moveJobByStep}
        />
      )}

      {view === 'list' && (
        <ListView
          jobs={store.filteredJobs}
          onEditJob={openEditModal}
          onUpdateStatus={store.updateJobStatus}
        />
      )}

      {view === 'analytics' && <AnalyticsView jobs={store.filteredJobs} />}

      {modalOpen && (
        <JobModal
          key={editingJob?.id ?? 'new'}
          open={modalOpen}
          editingJob={editingJob}
          onClose={closeModal}
          onSave={store.upsertJob}
          onDelete={store.deleteJob}
        />
      )}

      <ToastContainer toasts={store.toasts} />
    </div>
  );
}

export default App;

import { Download, Kanban, Moon, Plus, Sun } from 'lucide-react';
import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import type { ThemeMode, ViewMode } from '../types/job';

interface HeaderProps {
  view: ViewMode;
  onViewChange: (view: ViewMode) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNewJob: () => void;
  onExportCsv: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onResetDemo: () => void;
}

const TABS: { id: ViewMode; label: string }[] = [
  { id: 'kanban', label: 'Tablero' },
  { id: 'list', label: 'Lista' },
  { id: 'analytics', label: 'Analíticas' },
];

export function Header({
  view,
  onViewChange,
  theme,
  onToggleTheme,
  onNewJob,
  onExportCsv,
  onExportJson,
  onImportJson,
  onResetDemo,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', handleOutside);
    return () => document.removeEventListener('click', handleOutside);
  }, []);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onImportJson(file);
    e.target.value = '';
    setMenuOpen(false);
  };

  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[var(--border)]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] flex items-center justify-center shrink-0 shadow-sm">
            <Kanban className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-semibold leading-tight truncate">
              PostulaFlow
            </h1>
            <p className="text-xs text-[var(--muted-foreground)] truncate">
              Seguimiento de postulaciones · Frontend / Full-stack
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onNewJob}
          className="sm:hidden inline-flex items-center gap-1 px-3 py-2 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-medium shrink-0 hover:opacity-90 transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          Nueva
        </button>
      </div>

      <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-between sm:justify-end">
        <nav
          aria-label="Vistas"
          className="inline-flex items-center p-1 rounded-lg bg-[var(--card)] border border-[var(--border)] overflow-x-auto no-scrollbar"
        >
          {TABS.map((tab) => {
            const active = view === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onViewChange(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-[var(--primary)] text-[var(--primary-foreground)] shadow-sm'
                    : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleTheme}
            title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="inline-flex items-center justify-center p-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-[var(--foreground)] hover:bg-[var(--secondary)] transition cursor-pointer"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5" />
            ) : (
              <Moon className="w-3.5 h-3.5" />
            )}
          </button>

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="inline-flex items-center gap-1.5 px-2.5 py-2 rounded-lg bg-[var(--card)] border border-[var(--border)] text-xs font-medium text-[var(--foreground)] hover:bg-[var(--secondary)] transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Datos</span>
            </button>
            {menuOpen && (
              <div className="absolute right-0 mt-1.5 w-48 rounded-lg bg-[var(--card)] border border-[var(--border)] shadow-lg py-1 z-30 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    onExportCsv();
                    setMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-[var(--secondary)] cursor-pointer"
                >
                  Exportar como CSV
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onExportJson();
                    setMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-[var(--secondary)] cursor-pointer"
                >
                  Respaldar JSON
                </button>
                <label className="block w-full text-left px-3 py-2 hover:bg-[var(--secondary)] cursor-pointer">
                  <span>Importar JSON</span>
                  <input
                    type="file"
                    accept="application/json,.json"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                </label>
                <div className="my-1 border-t border-[var(--border)]" />
                <button
                  type="button"
                  onClick={() => {
                    onResetDemo();
                    setMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 text-[var(--muted-foreground)] hover:bg-[var(--secondary)] cursor-pointer"
                >
                  Restaurar datos demo
                </button>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onNewJob}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[var(--primary)] text-[var(--primary-foreground)] text-xs font-medium hover:opacity-90 transition cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Nueva postulación
          </button>
        </div>
      </div>
    </header>
  );
}

export type JobStatus =
  | 'saved'
  | 'applied'
  | 'interview'
  | 'challenge'
  | 'offer'
  | 'rejected';

export type Modality = 'Remoto' | 'Híbrido' | 'Presencial';

export type Priority = 'Alta' | 'Media' | 'Baja';

export type ViewMode = 'kanban' | 'list' | 'analytics';

export type SortField = 'company' | 'priority' | 'date' | 'status';

export type SortDirection = 'asc' | 'desc';

export type ThemeMode = 'light' | 'dark';

export interface StatusColumn {
  id: JobStatus;
  label: string;
  dot: string;
}

export interface JobApplication {
  id: string;
  company: string;
  role: string;
  status: JobStatus;
  modality: Modality;
  priority: Priority;
  salary: string;
  location: string;
  url: string;
  tags: string[];
  date: string;
  notes: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  variant?: 'success' | 'error';
}

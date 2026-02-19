export interface Task {
  id?: number;
  title: string;
  description?: string;
  dueDate?: Date | string;
  dueTime?: string;
  priority: TaskPriority;
  completed: boolean;
  folderId?: number;
  createdAt?: Date | string;
  updatedAt?: Date | string;
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export interface TaskSummary {
  total: number;
  completed: number;
  pending: number;
  urgent: number;
}

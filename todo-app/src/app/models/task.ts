/** Categorías permitidas por el enunciado. */
export const TASK_TYPES = ['trabajo', 'casa', 'negocios'] as const;

export type TaskType = (typeof TASK_TYPES)[number];

/** Tarea del usuario; `createdAt` es una fecha ISO 8601. */
export interface Task {
  id: string;
  name: string;
  description: string;
  type: TaskType;
  completed: boolean;
  createdAt: string;
}

export type NewTask = Pick<Task, 'name' | 'description' | 'type'>;

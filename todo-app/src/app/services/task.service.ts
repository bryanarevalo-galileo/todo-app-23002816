import { Injectable, computed, signal } from '@angular/core';
import { NewTask, Task } from '../models/task';

const STORAGE_KEY = 'todo-app-23002816.tasks';

/** Fuente única de verdad de las tareas, persistida en `localStorage`. */
@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly state = signal<Task[]>(this.load());

  readonly tasks = this.state.asReadonly();
  readonly pending = computed(() => this.state().filter((t) => !t.completed));
  readonly completed = computed(() => this.state().filter((t) => t.completed));

  add(data: NewTask): Task {
    const task: Task = {
      id: crypto.randomUUID(),
      name: data.name.trim(),
      description: data.description.trim(),
      type: data.type,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    this.update((tasks) => [task, ...tasks]);
    return task;
  }

  get(id: string): Task | undefined {
    return this.state().find((t) => t.id === id);
  }

  toggle(id: string): void {
    this.update((tasks) => tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  remove(id: string): void {
    this.update((tasks) => tasks.filter((t) => t.id !== id));
  }

  private update(fn: (tasks: Task[]) => Task[]): void {
    this.state.update(fn);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state()));
  }

  private load(): Task[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as Task[]) : [];
    } catch {
      // Datos corruptos: se descartan en lugar de bloquear la app.
      return [];
    }
  }
}

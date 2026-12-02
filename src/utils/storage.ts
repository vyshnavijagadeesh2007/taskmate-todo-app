import { Task } from '../types/task';

const STORAGE_KEY = 'taskmate_tasks_v1';

export function createTaskId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

export function loadTasks(): Task[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is Task =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as Task).id === 'string' &&
        typeof (item as Task).title === 'string' &&
        typeof (item as Task).description === 'string' &&
        typeof (item as Task).completed === 'boolean' &&
        typeof (item as Task).createdAt === 'string'
    );
  } catch {
    return [];
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private-browsing write errors gracefully
  }
}

export function formatTaskDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return 'Just now';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function buildSampleTasks(): Task[] {
  const now = Date.now();
  return [
    {
      id: createTaskId(),
      title: 'Review lecture notes on React hooks',
      description: 'Summarize useState and useEffect lifecycle examples before tomorrow’s lab.',
      completed: true,
      createdAt: new Date(now - 1000 * 60 * 60 * 24).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 5).toISOString(),
    },
    {
      id: createTaskId(),
      title: 'Finalize TaskMate project presentation slides',
      description: 'Include screenshots of task creation, editing, filtering, and localStorage persistence.',
      completed: false,
      createdAt: new Date(now - 1000 * 60 * 60 * 6).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 60 * 6).toISOString(),
    },
    {
      id: createTaskId(),
      title: 'Submit weekly assignment on student portal',
      description: 'Double-check PDF formatting and upload before 6:00 PM deadline.',
      completed: false,
      createdAt: new Date(now - 1000 * 60 * 30).toISOString(),
      updatedAt: new Date(now - 1000 * 60 * 30).toISOString(),
    },
  ];
}

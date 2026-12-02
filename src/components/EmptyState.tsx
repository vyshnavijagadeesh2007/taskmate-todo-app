import { ListPlus, Plus, RotateCcw } from 'lucide-react';
import { TaskFilter } from '../types/task';

interface EmptyStateProps {
  hasAnyTasks: boolean;
  activeFilter: TaskFilter;
  searchQuery: string;
  onCreateFirstTask: () => void;
  onLoadSampleTasks: () => void;
  onResetFilters: () => void;
}

export function EmptyState({
  hasAnyTasks,
  activeFilter,
  searchQuery,
  onCreateFirstTask,
  onLoadSampleTasks,
  onResetFilters,
}: EmptyStateProps) {
  if (!hasAnyTasks) {
    return (
      <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
        <svg
          width="72"
          height="72"
          viewBox="0 0 72 72"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="mb-5 text-slate-300"
        >
          <rect
            x="12"
            y="10"
            width="48"
            height="52"
            rx="10"
            className="fill-slate-50 stroke-slate-300"
            strokeWidth="2"
          />
          <rect x="24" y="6" width="24" height="8" rx="4" className="fill-blue-100 stroke-blue-400" strokeWidth="1.5" />
          <path d="M23 29L26.5 32.5L33 25.5" className="stroke-blue-600" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="38" y1="29" x2="50" y2="29" className="stroke-slate-300" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="27" cy="43" r="4" className="stroke-slate-300" strokeWidth="2" />
          <line x1="38" y1="43" x2="50" y2="43" className="stroke-slate-300" strokeWidth="2.5" strokeLinecap="round" />
        </svg>

        <h3 className="font-display text-lg font-semibold text-slate-900">
          Your task list is empty
        </h3>
        <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-500">
          Add your first task using the form to start organizing your day. Everything you create is automatically saved in your browser.
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onCreateFirstTask}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Create First Task</span>
          </button>

          <button
            type="button"
            onClick={onLoadSampleTasks}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <ListPlus className="h-4 w-4 shrink-0 text-blue-600" aria-hidden="true" />
            <span>Load Sample Tasks</span>
          </button>
        </div>
      </div>
    );
  }

  let title = 'No matching tasks';
  let subtitle = 'Try clearing your search or switching to a different filter.';

  if (searchQuery.trim()) {
    title = `No tasks match "${searchQuery.trim()}"`;
    subtitle = 'Check your spelling or view all tasks to find what you are looking for.';
  } else if (activeFilter === TaskFilter.PENDING) {
    title = 'No pending tasks';
    subtitle = 'You have completed everything on your list. Nice work!';
  } else if (activeFilter === TaskFilter.COMPLETED) {
    title = 'No completed tasks yet';
    subtitle = 'Check off any pending task when you finish it to see your progress here.';
  }

  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      <h3 className="font-display text-base font-semibold text-slate-900">
        {title}
      </h3>
      <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-slate-500">
        {subtitle}
      </p>
      <button
        type="button"
        onClick={onResetFilters}
        className="mt-5 inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      >
        <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>Show All Tasks</span>
      </button>
    </div>
  );
}

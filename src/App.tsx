import { Search, Trash2, Undo2, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { EmptyState } from './components/EmptyState';
import { Header } from './components/Header';
import { StatsStrip } from './components/StatsStrip';
import { TaskForm } from './components/TaskForm';
import { TaskItem } from './components/TaskItem';
import { Task, TaskFilter } from './types/task';
import { buildSampleTasks, createTaskId, loadTasks, saveTasks } from './utils/storage';

interface DeletedSnapshot {
  task: Task;
  index: number;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(() => loadTasks());
  const [activeFilter, setActiveFilter] = useState<TaskFilter>(TaskFilter.ALL);
  const [searchQuery, setSearchQuery] = useState('');
  const [lastDeleted, setLastDeleted] = useState<DeletedSnapshot | null>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  useEffect(() => {
    if (!lastDeleted) {
      return;
    }
    const timer = window.setTimeout(() => setLastDeleted(null), 5000);
    return () => window.clearTimeout(timer);
  }, [lastDeleted]);

  const totalCount = tasks.length;
  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  );
  const pendingCount = totalCount - completedCount;

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return tasks.filter((task) => {
      if (activeFilter === TaskFilter.PENDING && task.completed) {
        return false;
      }
      if (activeFilter === TaskFilter.COMPLETED && !task.completed) {
        return false;
      }
      if (query) {
        const matchesTitle = task.title.toLowerCase().includes(query);
        const matchesDescription = task.description.toLowerCase().includes(query);
        return matchesTitle || matchesDescription;
      }
      return true;
    });
  }, [tasks, activeFilter, searchQuery]);

  const focusNewTaskInput = () => {
    titleInputRef.current?.focus();
    titleInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleAddTask = (title: string, description: string) => {
    const now = new Date().toISOString();
    const newTask: Task = {
      id: createTaskId(),
      title,
      description,
      completed: false,
      createdAt: now,
      updatedAt: now,
    };
    setTasks((prev) => [newTask, ...prev]);
    if (activeFilter === TaskFilter.COMPLETED) {
      setActiveFilter(TaskFilter.ALL);
    }
  };

  const handleToggleComplete = (id: string) => {
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed, updatedAt: now }
          : task
      )
    );
  };

  const handleUpdateTask = (id: string, title: string, description: string) => {
    const now = new Date().toISOString();
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, title, description, updatedAt: now }
          : task
      )
    );
  };

  const handleDeleteTask = (id: string) => {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) {
      return;
    }
    const removed = tasks[index];
    setTasks((prev) => prev.filter((task) => task.id !== id));
    setLastDeleted({ task: removed, index });
  };

  const handleUndoDelete = () => {
    if (!lastDeleted) {
      return;
    }
    const { task, index } = lastDeleted;
    setTasks((prev) => {
      if (prev.some((existing) => existing.id === task.id)) {
        return prev;
      }
      const next = [...prev];
      const insertAt = Math.min(index, next.length);
      next.splice(insertAt, 0, task);
      return next;
    });
    setLastDeleted(null);
  };

  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((task) => !task.completed));
  };

  const handleLoadSampleTasks = () => {
    setTasks(buildSampleTasks());
    setActiveFilter(TaskFilter.ALL);
    setSearchQuery('');
  };

  const handleResetFilters = () => {
    setActiveFilter(TaskFilter.ALL);
    setSearchQuery('');
  };

  const filterButtons: { id: TaskFilter; label: string; count: number }[] = [
    { id: TaskFilter.ALL, label: 'All Tasks', count: totalCount },
    { id: TaskFilter.PENDING, label: 'Pending', count: pendingCount },
    { id: TaskFilter.COMPLETED, label: 'Completed', count: completedCount },
  ];

  return (
    <div id="top" className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeFilter={activeFilter}
        onSelectFilter={setActiveFilter}
        onNewTaskClick={focusNewTaskInput}
      />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance">
            Stay on top of your tasks
          </h1>
          <p className="mt-1.5 text-sm sm:text-base text-slate-600">
            Create tasks, track what is pending or done, and keep everything saved right in your browser.
          </p>
        </div>

        <StatsStrip
          totalCount={totalCount}
          pendingCount={pendingCount}
          completedCount={completedCount}
        />

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-6">
            <TaskForm
              onAddTask={handleAddTask}
              titleInputRef={titleInputRef}
            />
          </div>

          <section
            aria-label="Task list workspace"
            className="lg:col-span-8 space-y-4"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="tablist"
                aria-label="Filter tasks by status"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/80 p-1 self-start"
              >
                {filterButtons.map((tab) => {
                  const isSelected = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                        isSelected
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <span>{tab.label}</span>
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isSelected ? 'text-blue-600' : 'text-slate-400'
                        }`}
                      >
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <div className="relative flex-1 sm:w-52">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search tasks..."
                    aria-label="Search tasks"
                    className="block w-full min-h-[40px] rounded-lg border border-slate-200 bg-white pl-9 pr-8 py-2 text-xs text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                {completedCount > 0 && (
                  <button
                    type="button"
                    onClick={handleClearCompleted}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Clear Completed</span>
                  </button>
                )}
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              {filteredTasks.length === 0 ? (
                <EmptyState
                  hasAnyTasks={totalCount > 0}
                  activeFilter={activeFilter}
                  searchQuery={searchQuery}
                  onCreateFirstTask={focusNewTaskInput}
                  onLoadSampleTasks={handleLoadSampleTasks}
                  onResetFilters={handleResetFilters}
                />
              ) : (
                <ul className="divide-y divide-slate-200/80" aria-label="Task items">
                  {filteredTasks.map((task) => (
                    <TaskItem
                      key={task.id}
                      task={task}
                      onToggleComplete={handleToggleComplete}
                      onUpdateTask={handleUpdateTask}
                      onDeleteTask={handleDeleteTask}
                    />
                  ))}
                </ul>
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>TaskMate · Personal Task Manager</p>
          <p>Tasks are saved automatically in browser localStorage</p>
        </div>
      </footer>

      {lastDeleted && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900 px-4 py-3 text-sm text-white shadow-lg"
        >
          <span className="max-w-[200px] truncate">
            Deleted &ldquo;{lastDeleted.task.title}&rdquo;
          </span>
          <button
            type="button"
            onClick={handleUndoDelete}
            className="inline-flex min-h-[32px] items-center gap-1 rounded-md bg-blue-600 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Undo</span>
          </button>
          <button
            type="button"
            onClick={() => setLastDeleted(null)}
            aria-label="Dismiss notification"
            className="rounded p-1 text-slate-400 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

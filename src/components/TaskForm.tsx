import { CheckCircle2, Plus } from 'lucide-react';
import { FormEvent, RefObject, useEffect, useState } from 'react';

interface TaskFormProps {
  onAddTask: (title: string, description: string) => void;
  titleInputRef: RefObject<HTMLInputElement | null>;
}

export function TaskForm({ onAddTask, titleInputRef }: TaskFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) {
      return;
    }
    const timer = window.setTimeout(() => setJustAdded(false), 2400);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) {
      setError('Please enter a task title before adding.');
      titleInputRef.current?.focus();
      return;
    }

    onAddTask(trimmedTitle, trimmedDescription);
    setTitle('');
    setDescription('');
    setError('');
    setJustAdded(true);
  };

  const handleClear = () => {
    setTitle('');
    setDescription('');
    setError('');
    titleInputRef.current?.focus();
  };

  const hasContent = title.length > 0 || description.length > 0;

  return (
    <section
      aria-labelledby="add-task-heading"
      className="rounded-xl border border-slate-200 bg-white p-6"
    >
      <div className="mb-5">
        <h2
          id="add-task-heading"
          className="font-display text-lg font-semibold text-slate-900"
        >
          Add a New Task
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Write a short title and optional details to stay organized.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div>
          <label
            htmlFor="task-title"
            className="block text-sm font-medium text-slate-700"
          >
            Task Title <span className="text-red-600" aria-hidden="true">*</span>
          </label>
          <input
            ref={titleInputRef}
            id="task-title"
            name="title"
            type="text"
            value={title}
            maxLength={120}
            placeholder="e.g. Finish database assignment"
            aria-required="true"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'task-title-error' : undefined}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error && e.target.value.trim()) {
                setError('');
              }
            }}
            className={`mt-1.5 block w-full min-h-[44px] rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-0 ${
              error
                ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
            }`}
          />
          {error && (
            <p id="task-title-error" role="alert" className="mt-1.5 text-xs font-medium text-red-600">
              {error}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="task-description"
            className="block text-sm font-medium text-slate-700"
          >
            Description <span className="font-normal text-slate-400">(optional)</span>
          </label>
          <textarea
            id="task-description"
            name="description"
            rows={4}
            maxLength={500}
            value={description}
            placeholder="Add notes, deadlines, or steps to complete..."
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1.5 block w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
          <div className="mt-1 flex justify-end">
            <span className="font-mono text-[11px] tabular-nums text-slate-400">
              {description.length}/500
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-1">
          <button
            type="submit"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-700 active:bg-blue-800 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Add Task</span>
          </button>

          {hasContent && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex min-h-[40px] w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 transition-colors duration-150 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Clear Form
            </button>
          )}
        </div>

        {justAdded && (
          <div
            role="status"
            aria-live="polite"
            className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
            <span>Task added and saved to your browser.</span>
          </div>
        )}
      </form>
    </section>
  );
}

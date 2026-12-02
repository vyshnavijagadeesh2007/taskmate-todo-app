import { Check, Clock, Pencil, Trash2, X } from 'lucide-react';
import { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { Task } from '../types/task';
import { formatTaskDate } from '../utils/storage';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onUpdateTask: (id: string, title: string, description: string) => void;
  onDeleteTask: (id: string) => void;
}

export function TaskItem({
  task,
  onToggleComplete,
  onUpdateTask,
  onDeleteTask,
}: TaskItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);
  const [editDescription, setEditDescription] = useState(task.description);
  const [editError, setEditError] = useState('');
  const editTitleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) {
      editTitleRef.current?.focus();
    }
  }, [isEditing]);

  const startEditing = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditError('');
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setEditTitle(task.title);
    setEditDescription(task.description);
    setEditError('');
    setIsEditing(false);
  };

  const handleSave = () => {
    const trimmedTitle = editTitle.trim();
    if (!trimmedTitle) {
      setEditError('Task title cannot be empty.');
      editTitleRef.current?.focus();
      return;
    }
    onUpdateTask(task.id, trimmedTitle, editDescription.trim());
    setEditError('');
    setIsEditing(false);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      cancelEditing();
    } else if (
      event.key === 'Enter' &&
      (event.currentTarget.tagName === 'INPUT' || event.metaKey || event.ctrlKey)
    ) {
      event.preventDefault();
      handleSave();
    }
  };

  if (isEditing) {
    return (
      <li className="bg-slate-50/70 p-4 sm:p-5">
        <div className="space-y-3">
          <div>
            <label
              htmlFor={`edit-title-${task.id}`}
              className="block text-xs font-medium text-slate-700"
            >
              Edit Title <span className="text-red-600" aria-hidden="true">*</span>
            </label>
            <input
              ref={editTitleRef}
              id={`edit-title-${task.id}`}
              type="text"
              maxLength={120}
              value={editTitle}
              onChange={(e) => {
                setEditTitle(e.target.value);
                if (editError && e.target.value.trim()) {
                  setEditError('');
                }
              }}
              onKeyDown={handleKeyDown}
              aria-invalid={Boolean(editError)}
              className={`mt-1 block w-full min-h-[42px] rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                editError
                  ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                  : 'border-slate-300 focus:border-blue-600 focus:ring-blue-100'
              }`}
            />
            {editError && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {editError}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`edit-description-${task.id}`}
              className="block text-xs font-medium text-slate-700"
            >
              Edit Description
            </label>
            <textarea
              id={`edit-description-${task.id}`}
              rows={3}
              maxLength={500}
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Add task details..."
              className="mt-1 block w-full resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={cancelEditing}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors duration-150 hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Cancel</span>
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-blue-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>
      </li>
    );
  }

  return (
    <li className="group flex flex-col gap-3 p-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4 sm:p-5 transition-colors duration-150 hover:bg-slate-50/70">
      <div className="flex min-w-0 flex-1 items-start gap-3">
        <button
          type="button"
          onClick={() => onToggleComplete(task.id)}
          aria-pressed={task.completed}
          aria-label={
            task.completed
              ? `Mark "${task.title}" as pending`
              : `Mark "${task.title}" as completed`
          }
          className="flex h-11 w-11 -ml-2 -mt-2 shrink-0 items-center justify-center rounded-lg cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
        >
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-md border transition-colors duration-150 ${
              task.completed
                ? 'border-emerald-600 bg-emerald-600 text-white'
                : 'border-slate-300 bg-white text-transparent group-hover:border-blue-500'
            }`}
          >
            <Check className="h-3.5 w-3.5 stroke-[2.5]" aria-hidden="true" />
          </span>
        </button>

        <div className="min-w-0 flex-1">
          <h3
            className={`text-base font-semibold leading-snug break-words transition-colors duration-150 ${
              task.completed ? 'text-slate-400 line-through' : 'text-slate-900'
            }`}
          >
            {task.title}
          </h3>

          {task.description && (
            <p
              className={`mt-1 text-sm leading-relaxed whitespace-pre-line break-words ${
                task.completed ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              {task.description}
            </p>
          )}

          <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
            <span
              className={`inline-flex items-center gap-1 font-medium ${
                task.completed ? 'text-emerald-700' : 'text-amber-700'
              }`}
            >
              {task.completed ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Completed</span>
                </>
              ) : (
                <>
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pending</span>
                </>
              )}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">
              Added {formatTaskDate(task.createdAt)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pl-9 sm:pl-0 shrink-0">
        <button
          type="button"
          onClick={startEditing}
          aria-label={`Edit "${task.title}"`}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Edit</span>
        </button>

        <button
          type="button"
          onClick={() => onDeleteTask(task.id)}
          aria-label={`Delete "${task.title}"`}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-red-600 transition-colors duration-150 hover:border-red-200 hover:bg-red-50 hover:text-red-700 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Delete</span>
        </button>
      </div>
    </li>
  );
}

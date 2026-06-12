import { useState } from 'react';
import { Check, Trash2, Pencil, X, Save } from 'lucide-react';
import clsx from 'clsx';
import type { Todo } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [editing, setEditing] = useState<boolean>(false);
  const [draft, setDraft] = useState<string>(todo.text);

  function commit() {
    const trimmed = draft.trim();
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, trimmed);
    } else {
      setDraft(todo.text);
    }
    setEditing(false);
  }

  function cancel() {
    setDraft(todo.text);
    setEditing(false);
  }

  return (
    <li className="group flex items-center gap-3 rounded-lg border border-slate-100 bg-white p-3 shadow-sm transition hover:shadow-md">
      <button
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? 'Mark as active' : 'Mark as completed'}
        className={clsx(
          'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition',
          todo.completed
            ? 'border-indigo-600 bg-indigo-600 text-white'
            : 'border-slate-300 bg-white hover:border-indigo-400',
        )}
      >
        {todo.completed && <Check size={14} strokeWidth={3} />}
      </button>

      {editing ? (
        <input
          autoFocus
          value={draft}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDraft(e.target.value)}
          onKeyDown={(e: React.KeyboardEvent<HTMLInputElement>) => {
            if (e.key === 'Enter') commit();
            if (e.key === 'Escape') cancel();
          }}
          className="flex-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      ) : (
        <span
          onDoubleClick={() => setEditing(true)}
          className={clsx(
            'flex-1 truncate text-slate-800 transition',
            todo.completed && 'text-slate-400 line-through',
          )}
        >
          {todo.text}
        </span>
      )}

      <div className="flex items-center gap-1 opacity-60 transition group-hover:opacity-100">
        {editing ? (
          <>
            <button
              onClick={commit}
              aria-label="Save"
              className="rounded-md p-2 text-emerald-600 hover:bg-emerald-50"
            >
              <Save size={16} />
            </button>
            <button
              onClick={cancel}
              aria-label="Cancel"
              className="rounded-md p-2 text-slate-500 hover:bg-slate-100"
            >
              <X size={16} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              aria-label="Edit"
              className="rounded-md p-2 text-slate-500 hover:bg-slate-100"
            >
              <Pencil size={16} />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              aria-label="Delete"
              className="rounded-md p-2 text-rose-500 hover:bg-rose-50"
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>
    </li>
  );
}

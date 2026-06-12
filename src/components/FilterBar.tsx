import clsx from 'clsx';
import type { Filter } from '@/types';

type FilterBarProps = {
  filter: Filter;
  onChange: (f: Filter) => void;
  remaining: number;
  totalCompleted: number;
  onClearCompleted: () => void;
};

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

export default function FilterBar({
  filter,
  onChange,
  remaining,
  totalCompleted,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-100 bg-white p-3 text-sm shadow-sm">
      <span className="text-slate-600">
        <span className="font-semibold text-slate-900">{remaining}</span>{' '}
        {remaining === 1 ? 'task' : 'tasks'} left
      </span>

      <div className="flex items-center gap-1 rounded-md bg-slate-100 p-1">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => onChange(f.key)}
            className={clsx(
              'rounded px-3 py-1 font-medium transition',
              filter === f.key
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        onClick={onClearCompleted}
        disabled={totalCompleted === 0}
        className="rounded-md px-3 py-1 font-medium text-slate-500 transition hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:text-slate-500"
      >
        Clear completed
      </button>
    </div>
  );
}

import { useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import TodoInput from '@/components/TodoInput';
import TodoList from '@/components/TodoList';
import FilterBar from '@/components/FilterBar';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { uid } from '@/lib/utils';
import type { Todo, Filter } from '@/types';

export default function HomePage() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos:v1', []);
  const [filter, setFilter] = useState<Filter>('all');

  function addTodo(text: string) {
    const newTodo: Todo = {
      id: uid(),
      text,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  }

  function toggleTodo(id: string) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function editTodo(id: string, text: string) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  const filtered = useMemo(() => {
    if (filter === 'active') return todos.filter((t) => !t.completed);
    if (filter === 'completed') return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  const remaining = useMemo(() => todos.filter((t) => !t.completed).length, [todos]);
  const totalCompleted = todos.length - remaining;

  return (
    <div className="min-h-full bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="mx-auto flex max-w-2xl flex-col gap-6 px-4 py-12">
        <header className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md">
            <CheckCircle2 size={22} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">My Todos</h1>
            <p className="text-sm text-slate-500">Stay focused. One task at a time.</p>
          </div>
        </header>

        <TodoInput onAdd={addTodo} />

        <FilterBar
          filter={filter}
          onChange={setFilter}
          remaining={remaining}
          totalCompleted={totalCompleted}
          onClearCompleted={clearCompleted}
        />

        <TodoList
          todos={filtered}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        <footer className="pt-4 text-center text-xs text-slate-400">
          Tasks are saved in your browser&apos;s local storage.
        </footer>
      </div>
    </div>
  );
}

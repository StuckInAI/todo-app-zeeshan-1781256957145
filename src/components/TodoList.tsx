import TodoItem from '@/components/TodoItem';
import type { Todo } from '@/types';

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
};

export default function TodoList({ todos, onToggle, onDelete, onEdit }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-200 bg-white/60 p-8 text-center text-slate-500">
        Nothing here yet. Add your first task above!
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((t) => (
        <TodoItem key={t.id} todo={t} onToggle={onToggle} onDelete={onDelete} onEdit={onEdit} />
      ))}
    </ul>
  );
}

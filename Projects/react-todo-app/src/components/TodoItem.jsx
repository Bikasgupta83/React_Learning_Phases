const TodoItem = ({ task, onToggle }) => {
  return (
    <li className="flex items-center gap-3 bg-white border border-slate-200 hover:border-amber-300 hover:shadow-sm rounded-xl px-3.5 py-3 transition">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
      />
      <span
        className={`text-sm font-medium ${
          task.completed ? 'line-through text-slate-400' : 'text-slate-700'
        }`}
      >
        {task.text}
      </span>
    </li>
  );
};

export default TodoItem;

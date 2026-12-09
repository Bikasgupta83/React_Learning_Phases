import TodoItem from './TodoItem';

const TodoList = ({ todos = [], onToggleTodo }) => {
    return (
        <ul className="space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
                <span>Active Tasks</span>
                <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                    { todos.length }
                </span>
            </div>
            {todos.map((task) => (
                <TodoItem
                    key={task.id}
                    task={task}
                    onToggle={onToggleTodo}
                />
            ))}
        </ul>
    );
};

export default TodoList;

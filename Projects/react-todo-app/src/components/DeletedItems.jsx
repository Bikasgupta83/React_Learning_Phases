const DeletedItems = ({ deletedTask = [], onRestore, onClearAll }) => {
    if (deletedTask.length === 0) return null;

    return (
        <div className="pt-4 border-t border-slate-100 space-y-2.5">
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
                <span>Completed</span>
                <div className="flex items-center gap-2">
                    <button
                        onClick={onClearAll}
                        className="cursor-pointer px-2 py-0.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition"
                    >
                        Clear All
                    </button>
                    <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                        {deletedTask.length}
                    </span>
                </div>
            </div>
            <ul className="space-y-2">
                {deletedTask.map((task) => (
                    <li
                        key={task.id}
                        className="flex items-center gap-3 bg-slate-50/70 border border-slate-100 rounded-xl px-3.5 py-2.5 transition hover:bg-slate-100/70"
                    >
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange={() => onRestore(task.id)}
                            className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
                        />
                        <span className="text-sm line-through text-slate-400 select-none">
                            {task.text}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default DeletedItems;

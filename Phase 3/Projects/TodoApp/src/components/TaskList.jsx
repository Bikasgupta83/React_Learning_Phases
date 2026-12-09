
export function TaskList({ tasks, deleteTask, onEditTask }) {
    if (tasks.length === 0) {
        return (
            <div className="mt-8 rounded-xl border border-dashed border-slate-200 py-8 text-center">
                <p className="text-sm font-medium text-slate-400">
                    No tasks yet. Add one above!
                </p>
            </div>
        );
    }

    return (
        <ul className="mt-4 flex flex-col gap-2.5">
            {tasks.map((task, idx) => (
                <li
                    key={idx}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-xs transition hover:border-slate-300 hover:shadow-sm"
                >
                    <span className="flex-1 break-words text-left text-sm font-medium text-slate-700">
                        {task}
                    </span>

                    <div className="ml-auto flex shrink-0 items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => onEditTask(task, idx)}
                            className="cursor-pointer rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200"
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            onClick={() => deleteTask(idx)}
                            className="cursor-pointer rounded-lg bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
                        >
                            Delete
                        </button>
                    </div>
                </li>
            ))}
        </ul>
    );
}

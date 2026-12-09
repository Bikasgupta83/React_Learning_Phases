
import { useEffect, useState } from "react";

export function SearchInput({ onAddTask, editTask }) {
    const [search, setSearch] = useState("");

    useEffect(() => {
        if (editTask !== null) {
            setSearch(editTask.task);
        } else {
            setSearch("");
        }
    }, [editTask]);

    function handler(e) {
        e.preventDefault();

        if (!search.trim()) return;

        onAddTask(search);
        setSearch("");
    }

    return (
        <form onSubmit={handler} className="flex w-full items-center gap-2">
            <div className="relative flex-1">
                <input
                    type="text"
                    value={search}
                    placeholder="What needs to be done?"
                    onChange={(event) => setSearch(event.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-800 placeholder-slate-400 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
            </div>

            <button
                type="submit"
                className="inline-flex shrink-0 cursor-pointer items-center justify-center rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
            >
                {editTask !== null ? "Save" : "Add Task"}
            </button>
        </form>
    );
}

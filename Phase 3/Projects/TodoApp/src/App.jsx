
import { useState } from "react";
import { SearchInput } from "./components/SearchInput";
import { TaskList } from "./components/TaskList";

function App() {
    const [tasks, setTasks] = useState([]);
    const [editTask, setEditTask] = useState(null);

    function addTask(task) {
        if (task.trim() === "") {
            return;
        }

        if (editTask !== null) {
            const updatedTasks = [...tasks];

            updatedTasks[editTask.index] = task;

            setTasks(updatedTasks);

            setEditTask(null);
        } else {
            setTasks([...tasks, task]);
        }
    }

    function startEditing(task, index) {
        setEditTask({
            task: task,
            index: index
        });
    }

    function deleteTask(indexToDelete) {
        const updatedTasks = tasks.filter(
            (task, index) => index !== indexToDelete
        );

        setTasks(updatedTasks);

        if (editTask !== null) {
            if (editTask.index === indexToDelete) {
                setEditTask(null);
            } else if (editTask.index > indexToDelete) {
                setEditTask({
                    task: editTask.task,
                    index: editTask.index - 1
                });
            }
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4 font-sans text-slate-800">
            <div className="w-full max-w-lg rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl sm:p-8">
                <header className="mb-6 flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                            Todo List
                        </h1>
                        <p className="text-xs text-slate-500">
                            Stay organized and get things done
                        </p>
                    </div>

                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                        {tasks.length} {tasks.length === 1 ? "task" : "tasks"}
                    </span>
                </header>

                <SearchInput
                    onAddTask={addTask}
                    editTask={editTask}
                />

                <TaskList
                    tasks={tasks}
                    deleteTask={deleteTask}
                    onEditTask={startEditing}
                />
            </div>
        </div>
    );
}

export default App;

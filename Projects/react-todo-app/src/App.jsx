import { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import DeletedItems from './components/DeletedItems';
import { FaCalendarAlt } from 'react-icons/fa';

const App = () => {
  const [todos, setTodos] = useState([]);
  const [id, setId] = useState(1);
  const [deletedTask, setDeletedTask] = useState([]);
  const today = new Date();
  const monthsList = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
  const month = monthsList[today.getMonth()];

  const addTodo = (text) => {
    const newTodo = {
      id: id,
      text: text,
      completed: false,
    };
    setTodos((prevTodos) => [...prevTodos, newTodo]);
    setId((prevId) => prevId + 1);
  };

  const toggleTodo = (targetId) => {
    const taskToMove = todos.find((task) => task.id === targetId);
    if (!taskToMove) return;

    setTodos((prevTodos) => prevTodos.filter((task) => task.id !== targetId));

    setDeletedTask((prevDeleted) => [
      ...prevDeleted,
      { ...taskToMove, completed: true },
    ]);
  };

  const restoreTodo = (targetId) => {
    const taskToRestore = deletedTask.find((task) => task.id === targetId);
    if (!taskToRestore) return;

    setDeletedTask((prevDeleted) =>
      prevDeleted.filter((task) => task.id !== targetId)
    );
    setTodos((prevTodos) => [
      ...prevTodos,
      { ...taskToRestore, completed: false },
    ]);
  };

  const clearDeletedTodos = () => {
    setDeletedTask([]);
  }

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 flex justify-center items-start">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="logo text-3xl font-extrabold text-slate-800 tracking-tight">
            Todo
          </div>
          <div className="time flex items-center gap-3 text-right">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-600">
                Today
              </div>
              <div className="date text-sm font-medium text-slate-600">
                <span>{today.getDate()} </span>
                <span>{month} </span>
                <span>{today.getFullYear()} </span>
              </div>
            </div>
            <div className="p-2.5 bg-amber-100 text-amber-600 rounded-xl">
              <FaCalendarAlt size={20} />
            </div>
          </div>
        </div>
        <TodoForm onAddTodos={addTodo} />
        <TodoList todos={todos} onToggleTodo={toggleTodo} />
        <DeletedItems deletedTask={deletedTask} onRestore={restoreTodo} onClearAll={clearDeletedTodos} />
      </div>
    </div>
  );
};

export default App;

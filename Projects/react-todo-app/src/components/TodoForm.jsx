import { useState } from "react";

const TodoForm = ({onAddTodos}) =>{
    const [text, setText] = useState("");


    function submitHandler(e){ 
        e.preventDefault();

        if(!text.trim()) return;

        onAddTodos(text);
        setText("");
    }

    return(
        <form onSubmit={submitHandler} className="flex items-center gap-2">
            <input 
                type="text" 
                name="task" 
                id="task" 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add Task..."
                className="flex-1 bg-slate-50 border border-slate-200 text-slate-800 placeholder-slate-400 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition"
            />
            <button 
                className="w-10 h-10 flex items-center justify-center bg-amber-500 hover:bg-amber-600 active:scale-95 text-white font-bold rounded-xl shadow-sm text-xl transition cursor-pointer"
            >
                +
            </button>
        </form>
    )
}

export default TodoForm;

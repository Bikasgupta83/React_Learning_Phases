import { useReducer } from "react"

const initialState = 0;

function reducer(state, action) {
    switch (action.type) {
        case "increase":
            return state + 1;
        case "decrease":
            return state - 1;
        case "reset":
            return initialState;
        default:
            return state;
    }
}

export function Counter() {
    const [count, dispatch] = useReducer(reducer, initialState)
    return (
        <div className="flex flex-col items-center gap-4 p-4">
            <h2 className="text-xl font-semibold">Count: {count}</h2>

            <div className="grid grid-cols-3 gap-2">
                <button
                    className="rounded border border-gray-300 bg-gray-100 px-3 py-1 text-sm font-medium hover:bg-gray-200 active:scale-95 transition"
                    onClick={() => dispatch({ type: "increase" })}
                >
                    Increase
                </button>
                <button
                    className="rounded border border-gray-300 bg-gray-100 px-3 py-1 text-sm font-medium hover:bg-gray-200 active:scale-95 transition"
                    onClick={() => dispatch({ type: "decrease" })}
                >
                    Decrease
                </button>
                <button
                    className="rounded border border-gray-300 bg-gray-100 px-3 py-1 text-sm font-medium hover:bg-gray-200 active:scale-95 transition"
                    onClick={() => dispatch({ type: "reset" })}
                >
                    Reset
                </button>
            </div>
        </div>
    )
}

export default Counter;
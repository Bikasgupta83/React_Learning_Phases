import { useRef } from "react"

export function FocusOnInput(){
    const inputRef = useRef(null);

    function focusInput(){
        inputRef.current.focus();
    }
    return (
        <div className="flex gap-1 p-2">
            <input type="text" ref={inputRef} placeholder="Search..." className="border-1 border-black p-1" />

            <button onClick={focusInput} className="border-1 border-black bg-amber-400 text-white rounded-sm p-1">Focus Input</button>
        </div>
    )
}
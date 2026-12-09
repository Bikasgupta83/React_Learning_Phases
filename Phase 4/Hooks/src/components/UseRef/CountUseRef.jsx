import { useEffect, useRef, useState } from "react";

export function CountUseRef() {
    const [count, setCount] = useState(0);
    const a = useRef(0);

    useEffect(() => {
        a.current = a.current + 1;
        console.log(`Rerendering and the value of a is ${a.current}`);
    });

    return (
        <div className="m-3 p-3">
            <button
                onClick={() => setCount(count + 1)}
                className="cursor-pointer rounded-sm bg-gray-500 p-1 text-white"
            >
                Count: {count}
            </button>
        </div>
    );
}
import { useState , useEffect } from "react";


export function RerenderingExample() {

    const [count,setCount] = useState(0);

    useEffect(() => {
        console.log("rendering...");
    })

    return (
        <div>
            <div className="m-3 p-3">
                <button
                    onClick={() => setCount(count + 1)}
                    className="bg-gray-500 cursor-pointer rounded-sm p-2 font-bold"
                >
                    Count : {count}
                </button>
            </div>
        </div>
    )
}
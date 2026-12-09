import { useCallback, useState } from "react"

export function UseCallback(){
    const [count,setCount] = useState(0);
    const [name,setName] = useState("");

    const increaseCount = useCallback(()=>{
        setCount((prevCount) => prevCount + 1);
    },[])

    return(
        <div className="grid grid-cols-1 border-1 border-black m-4 w-50 p-5">
                <h2 className="border-1 p-1 mb-1">Count : {count}</h2>

            <button className="mb-1 border-1 border-green-500 bg-green-500 hover:bg-green-600 cursor-pointer rounded-sm text-white " onClick={increaseCount}>Increase Count</button>

            <input 
                className="border-1 border-black p-0.5"
                type="text"
                placeholder="Enter name..."
                onChange={(event)=>setName(event.target.value)}
            />
        </div>
    )
}
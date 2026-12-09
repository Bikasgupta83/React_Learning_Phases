import { useState } from "react"

export function States(){
    const [count,setCount] = useState(0);


    function IncrementHandler(){
        setCount(count+1);
    }

    function DecrementHandler(){
        setCount(count-1);
    }
    return(
        <div>
            <h2>Count : <span>{count}</span></h2>
            <button onClick={IncrementHandler}>Increment</button>
            <button onClick={DecrementHandler}>Decrement</button>
        </div>
    )
}
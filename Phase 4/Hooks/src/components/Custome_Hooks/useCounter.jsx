import { useState } from "react";

export function useCounter(){
    const [count,setCount] = useState(0);

    function increase(){
        setCount((prevCount)=>prevCount+1);
    }

    function decrease(){
        setCount((prevCount) => prevCount - 1);
    }

    function reset(){
        setCount(0)
    }

    return {
        count,
        increase,
        decrease,
        reset
    }
}
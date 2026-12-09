import { useEffect, useState } from "react"

export function EffectCleanUp(){
    const [second,setSecond] = useState(0);

    useEffect(()=>{
        const timerId = setInterval(()=>{
            setSecond((prev)=>prev+1)
        },1000)

        return() =>{
            clearInterval(timerId);
        }
    },[])
    return(
        <div>
            <h2>{second}</h2>
        </div>
    )
}
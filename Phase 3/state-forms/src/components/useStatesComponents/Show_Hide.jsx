import { useState } from "react"

export function Show_Hide(){
    const [isVisiable,setIsVisiable] = useState(false);
    return(
        <div>
            <h2>Toggle</h2>
            <button onClick={()=>setIsVisiable(!isVisiable)}>Toggle Message</button>
            
            {isVisiable && <p>Toggle</p>}
        </div>
    )
}
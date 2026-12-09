import { useEffect, useRef, useState } from "react"

export function BackgroundColorUseRef(){

    const BtnRef = useRef(null);
    const [count,setCount] = useState(0);

    useEffect(()=>{
        console.log("First Rerendering...")

        if(count == 5){
            BtnRef.current.style.backgroundColor = "red";
        }
    },[count])


    return(
        <div className="p-3 m-3 flex gap-2">
            <button ref={BtnRef} onClick={()=>setCount(count+1)} className="bg-gray-500 text-white rounded-sm p-1">Click</button>
            <button className="bg-green-500 text-white rounded-sm p-1"
                    onClick={()=>{(BtnRef.current.style.display == "none")
                                    ?BtnRef.current.style.display = "block"
                                    :BtnRef.current.style.display = "none"}}
                    >
                        Change me
            </button>
        </div>
    )
}
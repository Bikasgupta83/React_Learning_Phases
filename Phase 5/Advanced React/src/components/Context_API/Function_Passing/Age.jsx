import { useContext } from "react"
import { AgeContext } from "./ageContext"

export function Age(){
    const {age, handlerAge} = useContext(AgeContext)
    return(
        <div>
            <p>{age}</p>
            <button className="rounded border border-gray-300 bg-gray-100 px-3 py-1 text-sm font-medium hover:bg-gray-200 active:scale-95 transition" onClick={handlerAge}>Change</button>
        </div>
    )
}
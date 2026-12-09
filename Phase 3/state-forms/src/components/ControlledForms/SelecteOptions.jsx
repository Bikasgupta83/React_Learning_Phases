import { useState } from "react"

export function SelecteOptions(){
    const [city,setCity] = useState("Mumbai");
    return(
        <>
        <h2>Select</h2>
        <select 
            value={city}
            onChange={event => setCity(event.target.value)}
        >
            <option value="Mumbai">Mumbai</option>
            <option value="Pune">Pune</option>
            <option value="Delhi">Delhi</option>
        </select>
        </>
    )
}
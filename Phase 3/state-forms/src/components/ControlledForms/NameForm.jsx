import { useState } from "react"

export function NameForm(){
    const [name,setName] = useState("");
    return(
        <>
        <h1>Name Input</h1>
            <input 
                type="text"
                value={name}
                onChange={event => setName(event.target.value)}
                placeholder="Enter your name"
            />

            <p>Your name: {name}</p>
        </>
    )
}
import { useState } from "react"

export function Textarea(){
    const [message,setMessage] = useState("");

    return(<>
            <textarea 
                value={message}
                onChange={event => setMessage(event.target.value)}
                placeholder="Enter your message"
            />
    </>)
}
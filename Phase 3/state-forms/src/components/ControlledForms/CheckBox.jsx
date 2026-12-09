import { useState } from "react"

export function CheckBox(){
    const [isAccepted,setIsAccepted] = useState(false);
    return(<>
            <label>
                <input 
                    type="checkbox"
                    checked = {isAccepted}
                    onChange={event => setIsAccepted(event.target.checked)}
                />
                I accept the terms
            </label>
    </>)
}
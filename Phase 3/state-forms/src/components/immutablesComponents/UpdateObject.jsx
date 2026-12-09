import { useState } from "react"

export function UpdateObject({ object }) {
    const [user, setUser] = useState(object);

    function handler() {
        setUser(
            {
                ...user,
                age: 23
            }
        )
    }
    return (<>
        <h2>Update Objects</h2>

        <p>Name: {user.name}</p>
        <p>Age: {user.age}</p>

        <button onClick={handler}>Update Age</button>
    </>)
}
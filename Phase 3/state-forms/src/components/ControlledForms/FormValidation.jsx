import { useState } from "react"

export function FormValidation(){
    const [name,setName] = useState("");
    const [email,setEmail] = useState("");
    const [error,setError] = useState("");

    function submitHandler(event){
        event.preventDefault();

        if(!name.trim()){
            setError("Name is require!")
            return;
        }

        if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
            setError("Enter a valid email address!");
            return
        }

        setError("")
        alert("Form Submitted!");
    }

    return(<>
        <form onSubmit={submitHandler}>
            {error && <p>{error}</p>}

            <label htmlFor="name">
                Name :
                <input 
                    type="text"
                    value={name}
                    onChange={event => setName(event.target.value)}
                    placeholder="Enter Name"
                />
            </label>
            <label htmlFor="email">
                Email :
                <input 
                    type="email" 
                    value={email}
                    onChange={event => setEmail(event.target.value)}
                    placeholder="Enter Email"
                />
            </label>

            <button type="submit">Register</button>
        </form>
    </>)
}
import { useContext } from "react";
import { UserContext } from "./UserContext";

function Profile(){
    const {name, setName} = useContext(UserContext);

    return(
        <div>
            <h2>Hello, {name}</h2>

            <button className="rounded border border-gray-300 bg-gray-100 px-3 py-1 text-sm font-medium hover:bg-gray-200 active:scale-95 transition" onClick={()=>setName("Aakash")}>
                Change
            </button>
        </div>
    )
}

export default Profile;
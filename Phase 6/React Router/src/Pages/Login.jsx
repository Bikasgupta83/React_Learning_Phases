import { useNavigate } from "react-router";

function Login(){
    const navigate = useNavigate();

    function handleLogin(){
        navigate("/home")
    }
    return(
       <button onClick={handleLogin} className="border border-gray-200 bg-gray-300 active:bg-gray-400 p-2">
        Login
       </button>
    )
}


export default Login;
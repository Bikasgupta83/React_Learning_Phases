import { useState } from "react";
import { useNavigate } from "react-router";

function Login({ setIsLogin }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMsg, setErrorMsg] = useState("");

    const navigate = useNavigate();

    function handleSubmit(event) {
        event.preventDefault();

        if (username === "bikas" && password === "bikas") {
            setIsLogin(true);
            navigate("/products");
        } else {
            setErrorMsg("Invalid username or password!");
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 pt-16 px-4">
            <div className="flex items-center justify-center">
                <form
                    onSubmit={handleSubmit}
                    className="w-full max-w-md rounded-xl border border-gray-200 bg-white p-8 shadow-sm"
                >
                    <h2 className="mb-6 text-center text-2xl font-bold text-gray-800">
                        Login
                    </h2>

                    {errorMsg && (
                        <p className="mb-4 text-center text-sm font-medium text-red-600">
                            {errorMsg}
                        </p>
                    )}

                    <div className="mb-4">
                        <label
                            htmlFor="username"
                            className="mb-1 block text-sm font-medium text-gray-700"
                        >
                            Username
                        </label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter username"
                            required
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <div className="mb-6">
                        <label
                            htmlFor="password"
                            className="mb-1 block text-sm font-medium text-gray-700"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            required
                            className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full rounded-lg bg-blue-600 py-2.5 font-semibold text-white transition hover:bg-blue-700 cursor-pointer"
                    >
                        Login
                    </button>
                </form>
            </div>
        </div>
    );
}

export default Login;
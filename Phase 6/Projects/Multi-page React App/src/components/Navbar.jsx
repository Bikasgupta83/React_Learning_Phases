import { Link, useNavigate } from "react-router";

function Navbar({ isLogin, setIsLogin }) {
    const navigate = useNavigate();

    function handleLogout() {
        setIsLogin(false);
        navigate("/login");
    }

    return (
        <header className="w-full bg-slate-50 border-b border-slate-200 px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                <span className="text-lg font-semibold tracking-tight text-slate-800">
                    MyApp
                </span>

                <nav className="flex items-center justify-end gap-6">
                    <Link
                        to="/"
                        className="border-blue-100 bg-blue-200 hover:bg-blue-300 active:bg-blue-400 rounded px-4 py-2 font-medium"
                    >
                        Home
                    </Link>

                    {isLogin && (
                        <Link
                            to="/products"
                            className="border-blue-100 bg-blue-200 hover:bg-blue-300 active:bg-blue-400 rounded px-4 py-2 font-medium"
                        >
                            Products
                        </Link>
                    )}

                    {isLogin ? (
                        <button
                            onClick={handleLogout}
                            className="bg-red-500 text-white hover:bg-red-600 active:bg-red-700 rounded px-4 py-2 font-medium cursor-pointer"
                        >
                            Logout
                        </button>
                    ) : (
                        <Link
                            to="/login"
                            className="border-blue-100 bg-blue-200 hover:bg-blue-300 active:bg-blue-400 rounded px-4 py-2 font-medium"
                        >
                            Login
                        </Link>
                    )}
                </nav>
            </div>
        </header>
    );
}

export default Navbar;
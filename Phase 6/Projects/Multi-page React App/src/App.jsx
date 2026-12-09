import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Products from "./components/Products";
import Login from "./components/Login";
import ErrorBoundary from "./components/ErrorBoundary";

function App() {
    const [isLogin, setIsLogin] = useState(false);

    return (
        <BrowserRouter>
            <Navbar isLogin={isLogin} setIsLogin={setIsLogin} />

            <Routes>
                <Route path="/" element={<Home />} />

                <Route
                    path="/products"
                    element={
                        isLogin ? (
                            <ErrorBoundary>
                                <Products />
                            </ErrorBoundary>
                        ) : (
                            <Navigate to="/login" />
                        )
                    }
                />

                <Route
                    path="/login"
                    element={<Login setIsLogin={setIsLogin} />}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
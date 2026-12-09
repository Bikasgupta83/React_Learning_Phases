import { Navigate, Outlet, useLocation } from "react-router";

function ProtectedRoute({ isAuthenticated }) {
    const location = useLocation();
    
    if (!isAuthenticated) {
        return (
            <Navigate 
                to="/login" 
                state={{from:location}}
                replace 
            />
        );
    }

    return <Outlet />;
}

export default ProtectedRoute;
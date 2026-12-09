import { Link, Outlet } from "react-router";

function DashboardLayout() {
    return (
        <div>
            <h1>My Dashboard</h1>

            <nav>
                <Link to="/dashboard">Home</Link>
                {" | "}
                <Link to="/dashboard/profile">Profile</Link>
                {" | "}
                <Link to="/dashboard/settings">Settings</Link>
            </nav>

            <hr />

            <Outlet />
        </div>
    );
}

export default DashboardLayout;
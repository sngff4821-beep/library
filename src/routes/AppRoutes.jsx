
import { Routes, Route, Navigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

import Login from "../pages/auth/login";
import Register from "../pages/auth/Register";
import Dashboard from "../pages/dashboard/Dashboard";

function AppRoutes() {

    // Get current user from AuthContext
    const { user } = useAuth();

    return (
        <Routes>

            {/* Register */}
            <Route
                path="/register"
                element={
                    user ? <Navigate to="/dashboard" replace /> : <Register />
                }
            />

            {/* Login */}
            <Route
                path="/login"
                element={
                    user ? <Navigate to="/dashboard" replace /> : <Login />
                }
            />

            {/* Dashboard */}
            <Route
                path="/dashboard"
                element={
                    user ? <Dashboard /> : <Navigate to="/login" replace />
                }
            />

            {/* Default */}
            <Route
                path="*"
                element={
                    <Navigate to={user ? "/dashboard" : "/login"} replace />
                }
            />

        </Routes>
    );
}

export default AppRoutes;

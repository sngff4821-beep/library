
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { LogOut, Search } from "lucide-react";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Use your existing logout function
    const handleLogout = async () => {
        try {
            await logout();
            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    };

    return (
        <header className="topbar">
            <div className="topbar-search">
                <Search size={18} />
                <input placeholder="Search..." />
            </div>

            <div className="topbar-user">
                <div className="user-info">
                    <strong>{user?.name}</strong>
                    <small>{user?.role}</small>
                </div>

                <button className="logout-button" onClick={handleLogout}>
                    <LogOut size={17} />
                    <span>Logout</span>
                </button>
            </div>
        </header>
    );
}

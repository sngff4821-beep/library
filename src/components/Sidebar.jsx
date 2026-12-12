
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
import {
    LayoutDashboard, BookOpen, Users, Tags, UserRound,
    Building2, MapPin, ClipboardList, Receipt, CreditCard
} from "lucide-react";

const menus = [
    { title: "Dashboard", path: "/dashboard", icon: LayoutDashboard, roles: ["admin", "librarian", "member"] },
    { title: "Books", path: "/books", icon: BookOpen, roles: ["admin", "librarian", "member"] },
    { title: "Categories", path: "/categories", icon: Tags, roles: ["admin", "librarian"] },
    { title: "Authors", path: "/authors", icon: UserRound, roles: ["admin", "librarian"] },
    { title: "Publishers", path: "/publishers", icon: Building2, roles: ["admin", "librarian"] },
    { title: "Locations", path: "/locations", icon: MapPin, roles: ["admin", "librarian"] },
    { title: "Members", path: "/members", icon: Users, roles: ["admin"] },
    { title: "Library Staff", path: "/library-staff", icon: Users, roles: ["admin"] },
    { title: "Book Issues", path: "/book-issues", icon: ClipboardList, roles: ["admin", "librarian"] },
    { title: "Book Requests", path: "/book-requests", icon: ClipboardList, roles: ["admin", "librarian", "member"] },
    { title: "Member Statuses", path: "/member-statuses", icon: Tags, roles: ["admin"] },
    { title: "Request Statuses", path: "/request-statuses", icon: Tags, roles: ["admin"] },
    { title: "Fine Dues", path: "/fine-dues", icon: Receipt, roles: ["admin", "librarian"] },
    { title: "Fine Payments", path: "/fine-payments", icon: CreditCard, roles: ["admin", "librarian"] },
];

export default function Sidebar() {
    const { user } = useAuth();

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <span className="brand-icon">📚</span>
                <span>Libra<span className="brand-highlight">ry</span></span>
            </div>

            <div className="sidebar-label">MAIN MENU</div>

            <nav className="sidebar-menu">
                {menus
                    .filter(item => item.roles.includes(user?.role))
                    .map(item => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={({ isActive }) =>
                                    `sidebar-link ${isActive ? "active" : ""}`
                                }
                            >
                                {({ isActive }) => (
                                    <>
                                        <Icon size={19} />
                                        <span>{item.title}</span>
                                        {isActive && (
                                            <motion.div
                                                layoutId="active-menu"
                                                className="active-indicator"
                                            />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        );
                    })}
            </nav>

            <div className="sidebar-footer">
                <div className="sidebar-avatar">
                    {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <div>
                    <strong>{user?.name}</strong>
                    <small>{user?.role}</small>
                </div>
            </div>
        </aside>
    );
}

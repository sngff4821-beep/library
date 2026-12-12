
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
    LayoutDashboard,
    BookOpen,
    Users,
    Layers,
    ClipboardList,
    Settings,
    LogOut,
    Library,
    BookMarked,
    Clock,
    TrendingUp,
    ArrowUpRight,
    Search,
} from "lucide-react";

import "./Dashboard.css";

function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Logout user
    const handleLogout = async () => {
        try {
            await logout();
        } finally {
            navigate("/login", { replace: true });
        }
    };

    const isAdmin = user?.role === "admin";

    // Dashboard cards
    const adminCards = [
        {
            title: "Total Books",
            value: "1,250",
            icon: BookOpen,
            color: "blue",
            description: "Books in library",
        },
        {
            title: "Members",
            value: "320",
            icon: Users,
            color: "purple",
            description: "Registered members",
        },
        {
            title: "Categories",
            value: "18",
            icon: Layers,
            color: "orange",
            description: "Book categories",
        },
        {
            title: "Book Requests",
            value: "24",
            icon: ClipboardList,
            color: "green",
            description: "Pending requests",
        },
    ];

    const memberCards = [
        {
            title: "Available Books",
            value: "1,250",
            icon: BookOpen,
            color: "blue",
            description: "Explore available books",
        },
        {
            title: "My Borrowed Books",
            value: "3",
            icon: BookMarked,
            color: "purple",
            description: "Currently borrowed",
        },
        {
            title: "My Requests",
            value: "2",
            icon: ClipboardList,
            color: "orange",
            description: "Book requests",
        },
        {
            title: "Due Soon",
            value: "1",
            icon: Clock,
            color: "green",
            description: "Books to return",
        },
    ];

    const cards = isAdmin ? adminCards : memberCards;

    return (
        <div className="library-dashboard">

            {/* SIDEBAR */}
            <aside className="sidebar">

                <div className="brand">
                    <div className="brand-icon">
                        <Library size={25} />
                    </div>
                    <span>Book<span className="brand-highlight">Space</span></span>
                </div>

                <p className="menu-label">MENU</p>

                <nav className="sidebar-menu">
                    <a href="#dashboard" className="menu-item active">
                        <LayoutDashboard size={19} />
                        Dashboard
                    </a>

                    <a href="#books" className="menu-item">
                        <BookOpen size={19} />
                        Books
                    </a>

                    {isAdmin && (
                        <>
                            <a href="#members" className="menu-item">
                                <Users size={19} />
                                Members
                            </a>

                            <a href="#categories" className="menu-item">
                                <Layers size={19} />
                                Categories
                            </a>
                        </>
                    )}

                    <a href="#requests" className="menu-item">
                        <ClipboardList size={19} />
                        {isAdmin ? "Book Requests" : "My Requests"}
                    </a>
                </nav>

                <div className="sidebar-bottom">
                    <a href="#settings" className="menu-item">
                        <Settings size={19} />
                        Settings
                    </a>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        <LogOut size={19} />
                        Logout
                    </button>

                    <div className="sidebar-user">
                        <div className="user-avatar">
                            {user?.name?.charAt(0).toUpperCase() || "U"}
                        </div>

                        <div>
                            <strong>{user?.name || "User"}</strong>
                            <small>{user?.role || "member"}</small>
                        </div>
                    </div>
                </div>
            </aside>

            {/* MAIN CONTENT */}
            <main className="dashboard-main">

                {/* TOP NAVBAR */}
                <header className="topbar">
                    <div>
                        <span className="breadcrumb">Pages / Dashboard</span>
                        <h3>Dashboard</h3>
                    </div>

                    <div className="topbar-right">
                        <div className="search-box">
                            <Search size={17} />
                            <input placeholder="Search anything..." />
                        </div>

                        <div className="top-avatar">
                            {user?.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                    </div>
                </header>

                {/* WELCOME SECTION */}
                <section className="welcome-section">
                    <div className="welcome-content">
                        <span className="welcome-tag">
                            <TrendingUp size={15} />
                            LIBRARY MANAGEMENT SYSTEM
                        </span>

                        <h1>
                            Welcome back,
                            <br />
                            <span>{user?.name || "User"}!</span>
                        </h1>

                        <p>
                            {isAdmin
                                ? "Manage your library, organize books and keep everything running smoothly."
                                : "Discover your next favorite book and manage your reading journey."}
                        </p>

                        <button
                            className="welcome-button"
                            onClick={() => {
                                document.getElementById("dashboard-cards")
                                    ?.scrollIntoView({ behavior: "smooth" });
                            }}
                        >
                            Explore Dashboard
                            <ArrowUpRight size={18} />
                        </button>
                    </div>

                    <div className="welcome-art">
                        <div className="art-circle">
                            <Library size={100} strokeWidth={1.2} />
                        </div>
                        <div className="floating-book book-one">
                            <BookOpen size={25} />
                        </div>
                        <div className="floating-book book-two">
                            <BookMarked size={25} />
                        </div>
                    </div>
                </section>

                {/* STATISTICS */}
                <section id="dashboard-cards">
                    <div className="section-heading">
                        <div>
                            <h4>
                                {isAdmin ? "Library Overview" : "My Overview"}
                            </h4>
                            <p>
                                Here's what's happening in your library.
                            </p>
                        </div>

                        <span className="role-badge">
                            {isAdmin ? "ADMIN ACCOUNT" : "MEMBER ACCOUNT"}
                        </span>
                    </div>

                    <div className="stats-grid">
                        {cards.map((card, index) => {
                            const Icon = card.icon;

                            return (
                                <div
                                    className={`stat-card ${card.color}`}
                                    key={card.title}
                                    style={{ animationDelay: `${index * 0.12}s` }}
                                >
                                    <div className="stat-top">
                                        <div className="stat-icon">
                                            <Icon size={23} />
                                        </div>

                                        <ArrowUpRight size={18} className="stat-arrow" />
                                    </div>

                                    <h2>{card.value}</h2>
                                    <h5>{card.title}</h5>
                                    <p>{card.description}</p>
                                </div>
                            );
                        })}
                    </div>
                </section>

                {/* BOTTOM SECTION */}
                <section className="bottom-section">
                    <div className="activity-card">
                        <div className="activity-icon">
                            <BookOpen size={25} />
                        </div>

                        <div>
                            <h4>Explore the Library</h4>
                            <p>
                                {isAdmin
                                    ? "Start managing your books and members."
                                    : "Find interesting books and start reading today."}
                            </p>
                        </div>

                        <ArrowUpRight size={22} />
                    </div>
                </section>

                <footer className="dashboard-footer">
                    © 2026 BookSpace Library Management System.
                </footer>
            </main>
        </div>
    );
}

export default Dashboard;

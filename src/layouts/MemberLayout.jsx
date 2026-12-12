
import { Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function MemberLayout() {
    return (
        <div className="app-layout">
            <Sidebar />

            <div className="main-area">
                <Navbar />

                <motion.main
                    className="page-content"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <Outlet />
                </motion.main>
            </div>
        </div>
    );
}

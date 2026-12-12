
import { createContext, useContext, useState } from "react";
import api from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {

    // Get saved user when React starts
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    // REGISTER
    const register = async (name, email, password, password_confirmation) => {
        const response = await api.post("/register", {
            name,
            email,
            password,
            password_confirmation,
        });

        // Save token and user if backend returns them
        if (response.data.access_token) {
            localStorage.setItem("token", response.data.access_token);
        }

        if (response.data.user) {
            localStorage.setItem("user", JSON.stringify(response.data.user));
            setUser(response.data.user);
        }

        return response.data;
    };

    // LOGIN
    const login = async (email, password) => {
        const response = await api.post("/login", {
            email,
            password,
        });

        localStorage.setItem("token", response.data.access_token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        setUser(response.data.user);

        return response.data;
    };

    // LOGOUT
    const logout = async () => {
        try {
            await api.post("/logout");
        } finally {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, setUser, register, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}


import axios from "axios";

// Connect React to Laravel API
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api",

    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
});

// Automatically attach Bearer Token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

export default api;

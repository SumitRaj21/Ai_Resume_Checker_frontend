import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4040/api";

const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
});

// Attach bearer token when available (Postman `Authorization: Bearer {{token}}` behavior)
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// 🔹 Helper to extract error message
const handleError = (err) => {
    return (
        err.response?.data?.message ||
        err.message ||
        "Something went wrong"
    );
};

// ── Auth APIs ────────────────────────────────────────

export async function register({ username, email, password }) {
    try {
        const res = await api.post("/auth/register", {
            username,
            email,
            password,
        });

        const token = res?.data?.token || res?.data?.accessToken;
        if (token) localStorage.setItem("token", token);

        return { success: true, data: res.data };
    } catch (err) {
        console.error(err.response?.data || err.message)
        throw err
    }
}

export async function login({ email, password }) {
    try {
        const res = await api.post("/auth/login", {
            email,
            password,
        });

        const token = res?.data?.token || res?.data?.accessToken;
        if (token) localStorage.setItem("token", token);

        return { success: true, data: res.data };
    } catch (err) {
        console.error(err.response?.data || err.message)
        throw err
    }
}

export async function logout() {
    try {
        const res = await api.get("/auth/logout");
        localStorage.removeItem("token");

        return { success: true, data: res.data };
    } catch (err) {
        console.error(err.response?.data || err.message)
        throw err
    }
}

export async function getMe() {
    try {
        const res = await api.get("/auth/user");

        return { success: true, data: res.data };
    } catch (err) {
        console.error(err.response?.data || err.message)
        throw err
    }
}
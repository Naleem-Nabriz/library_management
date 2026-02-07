"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { getStorageItem, setStorageItem, removeStorageItem } from "../utils/storage";
import { MOCK_USERS } from "../data/mockData";
import { useRouter } from "next/navigation";

const AuthContext = createContext({
    user: null,
    login: async (email, password) => { },
    signup: async (name, email, password, role) => { },
    logout: () => { },
    isAuthenticated: false,
});

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const router = useRouter();

    // Load user from storage on mount
    useEffect(() => {
        const storedUser = getStorageItem("user", null);
        if (storedUser) {
            setUser(storedUser);
        }
    }, []);

    const login = async (email, password) => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Check mock users first (for initial admin/user)
        const mockUser = MOCK_USERS.find(
            (u) => u.email === email && u.password === password
        );

        if (mockUser) {
            if (mockUser.status === "active") {
                setUser(mockUser);
                setStorageItem("user", mockUser);
                return { success: true, role: mockUser.role };
            } else {
                return { success: false, error: "Account is disabled." };
            }
        }

        // Check localStorage users (registered ones)
        const localUsers = getStorageItem("registeredUsers", []);
        const localUser = localUsers.find(
            (u) => u.email === email && u.password === password
        );

        if (localUser) {
            if (localUser.status !== "active") {
                return { success: false, error: "Account is disabled." };
            }
            setUser(localUser);
            setStorageItem("user", localUser);
            return { success: true, role: localUser.role };
        }

        return { success: false, error: "Invalid email or password." };
    };

    const signup = async (name, email, password, role = "user") => {
        await new Promise((resolve) => setTimeout(resolve, 800));

        // Check if email exists in mock or local
        const localUsers = getStorageItem("registeredUsers", []);
        const allUsers = [...MOCK_USERS, ...localUsers];

        if (allUsers.find(u => u.email === email)) {
            return { success: false, error: "Email already exists." };
        }

        const newUser = {
            id: `u_${Date.now()}`,
            name,
            email,
            password,
            role, // Default to user unless specified
            status: 'active'
        };

        // Save to registeredUsers list
        setStorageItem("registeredUsers", [...localUsers, newUser]);

        // Auto login
        setUser(newUser);
        setStorageItem("user", newUser);

        return { success: true, role: newUser.role };
    };

    const logout = () => {
        setUser(null);
        removeStorageItem("user");
        router.push("/auth/login"); // Redirect to login
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}

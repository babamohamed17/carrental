import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI, setAuthHeader } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check if user is stored in localStorage
        const savedUser = localStorage.getItem('user');
        const savedPassword = localStorage.getItem('password');
        if (savedUser && savedPassword) {
            const parsedUser = JSON.parse(savedUser);
            setUser(parsedUser);
            setAuthHeader(parsedUser.email, savedPassword);
        } else {
            // Auto-login as Admin (No Security Mode)
            const defaultUser = {
                id: 1,
                firstName: 'Admin',
                lastName: 'User',
                email: 'admin@carrental.com',
                role: 'ADMIN',
                phone: '1234567890'
            };
            setUser(defaultUser);
            localStorage.setItem('user', JSON.stringify(defaultUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const response = await authAPI.login({ email, password });
            const userData = response.data;
            setUser(userData);
            setAuthHeader(email, password);
            localStorage.setItem('user', JSON.stringify(userData));
            localStorage.setItem('password', password);
            return { success: true, data: userData };
        } catch (error) {
            return { success: false, error: error.response?.data?.message || 'Login failed' };
        }
    };

    const register = async (userData) => {
        try {
            const response = await authAPI.register(userData);
            return { success: true, data: response.data };
        } catch (error) {
            return { success: false, error: error.response?.data?.message || 'Registration failed' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('password');
        setAuthHeader('', '');
    };

    const value = {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'ADMIN',
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
};

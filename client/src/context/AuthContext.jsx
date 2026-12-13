import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../api/axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Al recargar la página, verificamos si hay token y pedimos los datos del usuario
    useEffect(() => {
        const token = localStorage.getItem('access_token');
        if (token) {
            api.get('/users/me/')
                .then(response => setUser(response.data))
                .catch(() => {
                    localStorage.removeItem('access_token');
                    localStorage.removeItem('refresh_token');
                })
                .finally(() => setLoading(false));
        } else {
            setLoading(false);
        }
    }, []);

    const login = async (username, password) => {
        // 1. Pedimos los tokens
        const response = await api.post('/token/', { username, password });
        localStorage.setItem('access_token', response.data.access);
        localStorage.setItem('refresh_token', response.data.refresh);
        
        // 2. Pedimos los datos del usuario (username, is_staff, etc.)
        const userResponse = await api.get('/users/me/');
        setUser(userResponse.data);
        
        return userResponse.data;
    };

    const logout = () => {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
import React, { createContext, useState, useEffect, useContext } from 'react';
import axios from '../api/axios';
import { toast } from 'react-toastify';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const token = localStorage.getItem('fitnespace_token');
                if (token) {
                    const res = await axios.get('/user');
                    setUser(res.data);
                }
            } catch (error) {
                console.error('Auth check failed', error);
                localStorage.removeItem('fitnespace_token');
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, []);

    const login = async (email, password) => {
        try {
            await axios.get('http://localhost:8000/sanctum/csrf-cookie', { baseURL: '' });
            const res = await axios.post('/login', { email, password });
            localStorage.setItem('fitnespace_token', res.data.access_token);
            setUser(res.data.user);
            toast.success(`Welcome back, ${res.data.user.name}!`);
            return res.data.user;
        } catch (error) {
            toast.error(error.response?.data?.message || 'Login failed');
            throw error;
        }
    };

    const logout = async () => {
        try {
            await axios.post('/logout');
        } catch (error) {
            console.error(error);
        } finally {
            localStorage.removeItem('fitnespace_token');
            setUser(null);
            toast.info('Logged out successfully');
        }
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};
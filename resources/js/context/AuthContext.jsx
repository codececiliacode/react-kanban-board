import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api, ApiError } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => api.getToken());
    const [loading, setLoading] = useState(true);
    const [authError, setAuthError] = useState(null);
    const [fieldErrors, setFieldErrors] = useState({});

    const clearError = useCallback(() => {
        setAuthError(null);
        setFieldErrors({});
    }, []);

    // Check user session on initial load if token exists
    useEffect(() => {
        let isMounted = true;

        async function verifySession() {
            const storedToken = api.getToken();
            if (!storedToken) {
                if (isMounted) setLoading(false);
                return;
            }

            try {
                const response = await api.getUser();
                if (isMounted && response?.user) {
                    setUser(response.user);
                    setToken(storedToken);
                }
            } catch (err) {
                console.warn('Session verification failed, clearing token:', err.message);
                if (isMounted) {
                    api.removeToken();
                    setToken(null);
                    setUser(null);
                }
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        verifySession();

        return () => {
            isMounted = false;
        };
    }, []);

    const login = useCallback(async (email, password) => {
        clearError();
        try {
            const data = await api.login({ email, password });
            api.setToken(data.access_token);
            setToken(data.access_token);
            setUser(data.user);
            return { success: true, user: data.user };
        } catch (err) {
            const message = err instanceof ApiError ? err.message : 'An unexpected error occurred during login.';
            const errors = err instanceof ApiError && err.errors ? err.errors : {};
            setAuthError(message);
            setFieldErrors(errors);
            return { success: false, error: message, fieldErrors: errors };
        }
    }, [clearError]);

    const register = useCallback(async (name, email, password, password_confirmation) => {
        clearError();
        try {
            const data = await api.register({ name, email, password, password_confirmation });
            api.setToken(data.access_token);
            setToken(data.access_token);
            setUser(data.user);
            return { success: true, user: data.user };
        } catch (err) {
            const message = err instanceof ApiError ? err.message : 'An unexpected error occurred during registration.';
            const errors = err instanceof ApiError && err.errors ? err.errors : {};
            setAuthError(message);
            setFieldErrors(errors);
            return { success: false, error: message, fieldErrors: errors };
        }
    }, [clearError]);

    const logout = useCallback(async () => {
        try {
            await api.logout();
        } catch (err) {
            console.warn('Logout API error:', err.message);
        } finally {
            api.removeToken();
            setToken(null);
            setUser(null);
            clearError();
        }
    }, [clearError]);

    const value = {
        user,
        token,
        isAuthenticated: Boolean(token && user),
        loading,
        authError,
        fieldErrors,
        login,
        register,
        logout,
        clearError,
        setUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

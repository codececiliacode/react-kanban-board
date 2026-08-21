/**
 * API service helper for making authenticated requests to the Laravel backend.
 */

const API_BASE_URL = '/api';

export class ApiError extends Error {
    constructor(message, status, errors = null) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.errors = errors;
    }
}

export const api = {
    /**
     * Get the stored auth token
     */
    getToken() {
        return localStorage.getItem('auth_token');
    },

    /**
     * Set the auth token in localStorage
     */
    setToken(token) {
        if (token) {
            localStorage.setItem('auth_token', token);
        } else {
            localStorage.removeItem('auth_token');
        }
    },

    /**
     * Remove the auth token from localStorage
     */
    removeToken() {
        localStorage.removeItem('auth_token');
    },

    /**
     * Base request wrapper
     */
    async request(endpoint, options = {}) {
        const token = this.getToken();
        const headers = {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
            ...options.headers,
        };

        const config = {
            ...options,
            headers,
        };

        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);

        let data = null;
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            data = await response.json().catch(() => null);
        }

        if (!response.ok) {
            const message = data?.message || `Request failed with status ${response.status}`;
            const errors = data?.errors || null;
            throw new ApiError(message, response.status, errors);
        }

        return data;
    },

    /**
     * Auth APIs
     */
    register(payload) {
        return this.request('/register', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    },

    login(payload) {
        return this.request('/login', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
    },

    logout() {
        return this.request('/logout', {
            method: 'POST',
        });
    },

    getUser() {
        return this.request('/user', {
            method: 'GET',
        });
    },
};

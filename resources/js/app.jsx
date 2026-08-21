import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';

function MainApp() {
    const { isAuthenticated, loading } = useAuth();
    const [view, setView] = useState('login'); // 'login' | 'register' | 'dashboard'

    // If still verifying stored token on page load
    if (loading) {
        return (
            <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-200">
                <div className="relative">
                    <div className="w-12 h-12 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-indigo-400 animate-ping" />
                    </div>
                </div>
                <p className="mt-4 text-xs font-medium text-slate-400 tracking-wider uppercase">
                    Initializing AuthSphere...
                </p>
            </div>
        );
    }

    // Determine current view: If authenticated, default to dashboard unless switched
    const activeView = isAuthenticated ? 'dashboard' : (view === 'dashboard' ? 'login' : view);

    return (
        <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white overflow-hidden">
            {/* Ambient Background Glow Elements */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-indigo-600/20 via-purple-600/20 to-pink-600/10 rounded-full blur-[120px] animate-pulse-glow" />
                <div className="absolute top-1/3 -left-32 w-80 h-80 bg-violet-600/15 rounded-full blur-[100px] animate-float" />
                <div className="absolute bottom-10 -right-32 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px] animate-float" style={{ animationDelay: '3s' }} />
                <div className="absolute inset-0 bg-[radial-gradient(#334155_1px,transparent_1px)] [background-size:24px_24px] opacity-20" />
            </div>

            {/* Navigation Header */}
            <Navbar currentView={activeView} onNavigate={(v) => setView(v)} />

            {/* Main Content Area */}
            <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
                {activeView === 'dashboard' && <Dashboard />}

                {activeView === 'login' && (
                    <Login
                        onNavigate={(v) => setView(v)}
                        onSuccess={() => setView('dashboard')}
                    />
                )}

                {activeView === 'register' && (
                    <Register
                        onNavigate={(v) => setView(v)}
                        onSuccess={() => setView('dashboard')}
                    />
                )}
            </main>

            {/* Footer */}
            <footer className="relative z-10 border-t border-slate-800/60 py-6 text-center text-xs text-slate-500">
                <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p>&copy; {new Date().getFullYear()} AuthSphere. Powered by Laravel 12 &amp; React 19.</p>
                    <div className="flex items-center gap-4 text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            API Status: Online
                        </span>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default function App() {
    return (
        <AuthProvider>
            <MainApp />
        </AuthProvider>
    );
}

const rootElement = document.getElementById('app');
if (rootElement) {
    ReactDOM.createRoot(rootElement).render(
        <React.StrictMode>
            <App />
        </React.StrictMode>
    );
}
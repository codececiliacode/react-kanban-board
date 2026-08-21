import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ currentView, onNavigate }) {
    const { user, isAuthenticated, logout } = useAuth();

    return (
        <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                {/* Brand / Logo */}
                <button
                    type="button"
                    onClick={() => onNavigate(isAuthenticated ? 'dashboard' : 'login')}
                    className="flex items-center gap-3 group text-left focus:outline-none"
                >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-violet-600 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                        <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <div>
                    </div>
                </button>

                {/* Navigation actions */}
                <nav className="flex items-center gap-2 sm:gap-3">
                    {isAuthenticated ? (
                        <>
                            <div className="hidden sm:flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-xs">
                                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-[11px]">
                                    {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                                </div>
                                <span className="font-medium text-slate-200 truncate max-w-[140px]">{user?.name}</span>
                            </div>

                            <button
                                type="button"
                                onClick={() => logout()}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700/80 transition-all duration-150 focus:outline-none"
                            >
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                <span>Sign Out</span>
                            </button>
                        </>
                    ) : (
                        <div className="flex items-center gap-1.5 bg-slate-900/80 p-1 rounded-xl border border-slate-800/80">
                            <button
                                type="button"
                                onClick={() => onNavigate('login')}
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${currentView === 'login'
                                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30 font-semibold'
                                    : 'text-slate-400 hover:text-slate-200'
                                    }`}
                            >
                                Sign In
                            </button>
                            <button
                                type="button"
                                onClick={() => onNavigate('register')}
                                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${currentView === 'register'
                                    ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/30 font-semibold'
                                    : 'text-slate-400 hover:text-slate-200'
                                    }`}
                            >
                                Sign Up
                            </button>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
}

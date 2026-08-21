import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Dashboard() {
    const { user, token, logout } = useAuth();
    const [copied, setCopied] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const handleCopyToken = () => {
        if (!token) return;
        navigator.clipboard.writeText(token);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleLogout = async () => {
        setIsLoggingOut(true);
        await logout();
    };

    const formattedDate = user?.created_at
        ? new Date(user.created_at).toLocaleDateString(undefined, {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
          })
        : 'Active';

    return (
        <div className="w-full max-w-4xl mx-auto space-y-6">
            {/* Top Welcome Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900/60 via-purple-900/40 to-slate-900/80 border border-indigo-500/20 p-8 sm:p-10 backdrop-blur-xl shadow-2xl">
                <div className="absolute top-0 right-0 -mt-12 -mr-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div className="flex items-center gap-5">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-indigo-500/30">
                            {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                                    Hello, {user?.name || 'Authenticated User'}!
                                </h1>
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                    Active
                                </span>
                            </div>
                            <p className="text-sm text-slate-300 mt-1">
                                {user?.email} &bull; Member since {formattedDate}
                            </p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800/90 hover:bg-rose-600/90 text-slate-200 hover:text-white border border-slate-700 hover:border-rose-500 text-sm font-medium transition-all duration-200 shadow-md focus:outline-none disabled:opacity-50"
                    >
                        {isLoggingOut ? (
                            <span>Signing out...</span>
                        ) : (
                            <>
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                <span>Sign Out</span>
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Grid of Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {/* User Profile Card */}
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl hover:border-slate-700/80 transition-all">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <h3 className="text-base font-bold text-white">Profile Details</h3>
                    </div>
                    <div className="space-y-3 text-xs">
                        <div>
                            <span className="text-slate-400 block">User ID</span>
                            <span className="text-slate-200 font-mono font-medium">{user?.id || '—'}</span>
                        </div>
                        <div>
                            <span className="text-slate-400 block">Full Name</span>
                            <span className="text-slate-200 font-medium">{user?.name || '—'}</span>
                        </div>
                        <div>
                            <span className="text-slate-400 block">Email</span>
                            <span className="text-slate-200 font-medium truncate block">{user?.email || '—'}</span>
                        </div>
                    </div>
                </div>

                {/* Authentication Security Card */}
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl hover:border-slate-700/80 transition-all">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/20">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        </div>
                        <h3 className="text-base font-bold text-white">Sanctum Token</h3>
                    </div>
                    <div className="space-y-3 text-xs">
                        <div>
                            <span className="text-slate-400 block">Token Type</span>
                            <span className="text-slate-200 font-medium">Personal Access Token (Bearer)</span>
                        </div>
                        <div>
                            <span className="text-slate-400 block mb-1">Token Preview</span>
                            <div className="flex items-center gap-2">
                                <input
                                    type="password"
                                    readOnly
                                    value={token || ''}
                                    className="bg-slate-950/80 border border-slate-800 rounded-lg px-2.5 py-1 text-slate-300 font-mono text-[11px] w-full outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={handleCopyToken}
                                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium transition-colors border border-slate-700 whitespace-nowrap focus:outline-none"
                                >
                                    {copied ? 'Copied!' : 'Copy'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* API Endpoints Card */}
                <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-6 backdrop-blur-xl hover:border-slate-700/80 transition-all">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                            </svg>
                        </div>
                        <h3 className="text-base font-bold text-white">Live API Status</h3>
                    </div>
                    <div className="space-y-2 text-xs">
                        <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                            <span className="font-mono text-indigo-400 font-semibold">POST /api/register</span>
                            <span className="text-emerald-400 font-medium">Ready</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                            <span className="font-mono text-indigo-400 font-semibold">POST /api/login</span>
                            <span className="text-emerald-400 font-medium">Ready</span>
                        </div>
                        <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950/40 border border-slate-800/60">
                            <span className="font-mono text-indigo-400 font-semibold">GET /api/user</span>
                            <span className="text-emerald-400 font-medium">Verified</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

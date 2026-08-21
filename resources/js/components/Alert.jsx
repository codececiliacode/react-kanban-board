import React from 'react';

export default function Alert({ type = 'error', message, onClose, className = '' }) {
    if (!message) return null;

    const styles = {
        error: {
            bg: 'bg-rose-500/10 border-rose-500/30 text-rose-300',
            icon: (
                <svg className="w-5 h-5 text-rose-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
        },
        success: {
            bg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
            icon: (
                <svg className="w-5 h-5 text-emerald-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
        },
        info: {
            bg: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300',
            icon: (
                <svg className="w-5 h-5 text-indigo-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
        },
    };

    const currentStyle = styles[type] || styles.error;

    return (
        <div
            className={`flex items-start gap-3 p-3.5 rounded-xl border backdrop-blur-md text-sm transition-all animate-fadeIn ${currentStyle.bg} ${className}`}
            role="alert"
        >
            {currentStyle.icon}
            <div className="flex-1 font-medium">{message}</div>
            {onClose && (
                <button
                    type="button"
                    onClick={onClose}
                    className="text-slate-400 hover:text-slate-200 transition-colors p-0.5 rounded-lg focus:outline-none"
                    aria-label="Dismiss alert"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            )}
        </div>
    );
}

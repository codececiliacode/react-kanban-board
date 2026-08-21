import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/Input';
import Alert from '../components/Alert';

// Icons
function UserIcon({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
    );
}

function MailIcon({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
    );
}

function LockIcon({ className }) {
    return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
    );
}

export default function Register({ onNavigate, onSuccess }) {
    const { register, authError, fieldErrors, clearError } = useAuth();

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Calculate password strength indicator
    const getPasswordStrength = () => {
        if (!password) return { label: '', percent: 0, color: 'bg-slate-700' };
        let score = 0;
        if (password.length >= 8) score += 1;
        if (/[A-Z]/.test(password)) score += 1;
        if (/[0-9]/.test(password)) score += 1;
        if (/[^A-Za-z0-9]/.test(password)) score += 1;

        if (score <= 1) return { label: 'Weak', percent: 25, color: 'bg-rose-500' };
        if (score === 2) return { label: 'Fair', percent: 50, color: 'bg-amber-500' };
        if (score === 3) return { label: 'Good', percent: 75, color: 'bg-indigo-500' };
        return { label: 'Strong', percent: 100, color: 'bg-emerald-500' };
    };

    const strength = getPasswordStrength();
    const passwordsMatch = password && passwordConfirmation && password === passwordConfirmation;
    const passwordsMismatch = password && passwordConfirmation && password !== passwordConfirmation;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const result = await register(name, email, password, passwordConfirmation);
        setIsSubmitting(false);

        if (result.success) {
            if (onSuccess) onSuccess();
        }
    };

    return (
        <div className="w-full max-w-md mx-auto">
            {/* Card wrapper */}
            <div className="relative bg-slate-900/70 border border-slate-800/80 rounded-3xl p-8 sm:p-10 backdrop-blur-2xl shadow-2xl shadow-black/40 overflow-hidden">
                {/* Decorative top accent gradient line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500" />

                {/* Header */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 mb-4 shadow-inner">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-extrabold text-white tracking-tight sm:text-3xl">
                        Create Account
                    </h1>
                    <p className="mt-2 text-sm text-slate-400">
                        Join today and start building with Laravel & React
                    </p>
                </div>

                {/* Global Error Banner */}
                {authError && (
                    <div className="mb-6">
                        <Alert type="error" message={authError} onClose={clearError} />
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        id="name"
                        name="name"
                        type="text"
                        label="Full Name"
                        placeholder="Jane Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        error={fieldErrors.name}
                        icon={UserIcon}
                        required
                        autoComplete="name"
                        disabled={isSubmitting}
                    />

                    <Input
                        id="email"
                        name="email"
                        type="email"
                        label="Email Address"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        error={fieldErrors.email}
                        icon={MailIcon}
                        required
                        autoComplete="email"
                        disabled={isSubmitting}
                    />

                    <div>
                        <Input
                            id="password"
                            name="password"
                            type="password"
                            label="Password"
                            placeholder="At least 8 characters"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            error={fieldErrors.password}
                            icon={LockIcon}
                            required
                            autoComplete="new-password"
                            disabled={isSubmitting}
                        />

                        {/* Password strength meter */}
                        {password && (
                            <div className="mt-2 space-y-1">
                                <div className="flex justify-between items-center text-[11px]">
                                    <span className="text-slate-400">Strength</span>
                                    <span className="font-semibold text-slate-300">{strength.label}</span>
                                </div>
                                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                        className={`h-full transition-all duration-300 rounded-full ${strength.color}`}
                                        style={{ width: `${strength.percent}%` }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    <div>
                        <Input
                            id="password_confirmation"
                            name="password_confirmation"
                            type="password"
                            label="Confirm Password"
                            placeholder="Repeat your password"
                            value={passwordConfirmation}
                            onChange={(e) => setPasswordConfirmation(e.target.value)}
                            icon={LockIcon}
                            required
                            autoComplete="new-password"
                            disabled={isSubmitting}
                        />

                        {/* Match status feedback */}
                        {passwordsMatch && (
                            <div className="flex items-center gap-1.5 text-xs text-emerald-400 mt-1.5 animate-fadeIn">
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                                <span>Passwords match</span>
                            </div>
                        )}
                        {passwordsMismatch && (
                            <div className="flex items-center gap-1.5 text-xs text-rose-400 mt-1.5 animate-fadeIn">
                                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                                <span>Passwords do not match yet</span>
                            </div>
                        )}
                    </div>

                    {/* Submit Button */}
                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full relative group overflow-hidden rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-pink-600 p-[1px] font-semibold text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:shadow-purple-500/40 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            <div className="relative flex items-center justify-center gap-2 rounded-[11px] bg-gradient-to-r from-purple-600 to-indigo-600 px-4 py-3 transition-colors group-hover:bg-opacity-90">
                                {isSubmitting ? (
                                    <>
                                        <svg className="w-5 h-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                        </svg>
                                        <span>Creating account...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Create Account</span>
                                        <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                        </svg>
                                    </>
                                )}
                            </div>
                        </button>
                    </div>
                </form>

                {/* Footer Switch */}
                <div className="mt-6 pt-5 border-t border-slate-800/80">
                    <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-400">Already have an account?</span>
                        <button
                            type="button"
                            onClick={() => {
                                clearError();
                                onNavigate('login');
                            }}
                            className="text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors focus:outline-none"
                        >
                            Sign In &rarr;
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

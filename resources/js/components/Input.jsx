import React, { useState } from 'react';

export default function Input({
    id,
    name,
    type = 'text',
    label,
    placeholder,
    value,
    onChange,
    disabled = false,
    required = false,
    error = null,
    icon: Icon = null,
    autoComplete,
    hint,
}) {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
        <div className="w-full space-y-1.5">
            {label && (
                <div className="flex justify-between items-center text-sm">
                    <label htmlFor={id} className="font-medium text-slate-200">
                        {label}
                        {required && <span className="text-rose-400 ml-1">*</span>}
                    </label>
                    {hint && <span className="text-xs text-slate-400">{hint}</span>}
                </div>
            )}

            <div className="relative group">
                {Icon && (
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-indigo-400 transition-colors">
                        <Icon className="w-5 h-5" />
                    </div>
                )}

                <input
                    id={id}
                    name={name}
                    type={inputType}
                    value={value}
                    onChange={onChange}
                    disabled={disabled}
                    required={required}
                    autoComplete={autoComplete}
                    placeholder={placeholder}
                    className={`w-full bg-slate-900/80 border text-slate-100 placeholder-slate-500 rounded-xl px-4 py-2.5 text-sm transition-all duration-200 outline-none
                        ${Icon ? 'pl-11' : 'pl-4'}
                        ${isPassword ? 'pr-11' : 'pr-4'}
                        ${
                            error
                                ? 'border-rose-500/70 focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20'
                                : 'border-slate-700/80 hover:border-slate-600 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'
                        }
                        ${disabled ? 'opacity-60 cursor-not-allowed bg-slate-800/40' : ''}
                    `}
                />

                {isPassword && (
                    <button
                        type="button"
                        tabIndex={-1}
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-200 transition-colors focus:outline-none"
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                        {showPassword ? (
                            // Eye Slash Icon
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                            </svg>
                        ) : (
                            // Eye Icon
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        )}
                    </button>
                )}
            </div>

            {error && (
                <div className="flex items-center gap-1.5 text-xs text-rose-400 mt-1 animate-fadeIn">
                    <svg className="w-3.5 h-3.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    <span>{Array.isArray(error) ? error[0] : error}</span>
                </div>
            )}
        </div>
    );
}

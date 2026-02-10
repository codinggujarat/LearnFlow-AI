import React, { InputHTMLAttributes } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className, id, ...props }) => {
    return (
        <div className="w-full space-y-2">
            {label && (
                <label htmlFor={id} className="text-[10px] font-black text-[var(--text-tertiary)] uppercase tracking-[0.2em] leading-none mb-1 block">
                    {label}
                </label>
            )}
            <input
                id={id}
                className={cn(
                    "flex h-12 w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-4 py-2 text-sm font-bold ring-offset-[var(--bg-primary)] file:border-0 file:bg-transparent file:text-sm file:font-black placeholder:text-[var(--text-tertiary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-primary)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
                    error && "border-[var(--text-primary)] focus-visible:ring-[var(--text-primary)]",
                    className
                )}
                {...props}
            />
            {error && <p className="text-[10px] text-[var(--text-primary)] font-black uppercase tracking-widest mt-2">{error}</p>}
        </div>
    );
};

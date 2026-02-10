import React from 'react';

export const AuthLayout: React.FC<{ children: React.ReactNode; title: string; subtitle: string }> = ({
    children,
    title,
    subtitle
}) => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--bg-secondary)] px-4">
            <div className="max-w-md w-full space-y-8 bg-[var(--bg-card)] p-10 rounded-2xl shadow-heavy border border-[var(--border-primary)]">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center p-3 rounded-xl bg-[var(--text-primary)] text-[var(--bg-primary)] mb-6 shadow-heavy">
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                        </svg>
                    </div>
                    <h1 className="text-3xl font-black text-[var(--text-primary)] font-display tracking-tight">{title}</h1>
                    <p className="mt-2 text-sm text-[var(--text-tertiary)] font-bold uppercase tracking-widest leading-none">{subtitle}</p>
                </div>
                {children}
            </div>
        </div>
    );
};

import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps {
    children: React.ReactNode;
    className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className }) => {
    return (
        <div className={cn(
            "bg-[var(--bg-card)] rounded-2xl border border-[var(--border-primary)] shadow-soft overflow-hidden transition-all duration-300",
            className
        )}>
            {children}
        </div>
    );
};

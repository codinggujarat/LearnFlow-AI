import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
    Home,
    BookOpen,
    Code,
    Library,
    BarChart3,
    Settings,
    HelpCircle,
    Medal,
    Trophy,
    X
} from 'lucide-react';

const navItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: BookOpen, label: 'Learning', path: '/learn' },
    { icon: Code, label: 'Code Tools', path: '/code' },
    { icon: Library, label: 'Knowledge Base', path: '/knowledge' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
    { icon: Medal, label: 'Achievements', path: '/achievements' },
    { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
];

export const Sidebar: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <aside className={`
            fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[var(--bg-card)] border-r border-[var(--border-primary)] 
            flex flex-col transition-all duration-300 transform 
            ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
            <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-2 group cursor-pointer" onClick={() => { navigate('/dashboard'); onClose(); }}>
                        <div className="p-1.5 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] group-hover:rotate-12 transition-transform">
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                            </svg>
                        </div>
                        <span className="font-display text-xl font-bold text-[var(--text-primary)] tracking-tight">LearnFlow AI</span>
                    </div>
                    <button onClick={onClose} className="p-2 lg:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <nav className="space-y-1">
                    {navItems.map((item) => {
                        const isActive = location.pathname.startsWith(item.path);
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={onClose}
                                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${isActive
                                    ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-heavy translate-x-1'
                                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
                                    }`}
                            >
                                <item.icon className={`w-4 h-4 ${isActive ? 'scale-110' : ''}`} />
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="mt-auto p-6 border-t border-[var(--border-secondary)]">
                <nav className="space-y-1">
                    <Link to="/settings" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]">
                        <Settings className="w-4 h-4" />
                        Settings
                    </Link>
                    <Link to="/help" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]">
                        <HelpCircle className="w-4 h-4" />
                        Help Center
                    </Link>
                </nav>
            </div>
        </aside>
    );
};

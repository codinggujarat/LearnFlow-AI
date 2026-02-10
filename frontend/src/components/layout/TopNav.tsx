import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Search, User, Moon, Sun, Menu, CheckCircle2, Trophy, Sparkles } from 'lucide-react';
import { useAuth } from '../../store/AuthContext';
import { useTheme } from '../../store/ThemeContext';

export const TopNav: React.FC<{ onMenuClick: () => void }> = ({ onMenuClick }) => {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);

    // Mock live notifications
    const [notifications, setNotifications] = useState([
        { id: 1, title: 'Achievement Unlocked', message: 'You earned the "Fast Learner" badge!', type: 'success', icon: Trophy, path: '/achievements', time: '2m ago' },
        { id: 2, title: 'Leaderboard Update', message: 'You moved up to Rank #42!', type: 'info', icon: Sparkles, path: '/leaderboard', time: '1h ago' },
    ]);

    const handleNotificationClick = (path: string, id: number) => {
        navigate(path);
        setNotifications(prev => prev.filter((n: any) => n.id !== id));
        setIsNotificationsOpen(false);
    };

    return (
        <header className="h-16 bg-[var(--bg-card)] border-b border-[var(--border-primary)] flex items-center justify-between px-4 md:px-8 sticky top-0 z-40 transition-all duration-300">
            <div className="flex items-center gap-4 flex-1">
                <button
                    onClick={onMenuClick}
                    className="p-2 lg:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded-lg transition-all"
                >
                    <Menu className="w-5 h-5" />
                </button>

                <div className="flex-1 max-w-xl hidden md:block">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-tertiary)]" />
                        <input
                            type="text"
                            placeholder="Search your knowledge base..."
                            className="w-full bg-[var(--bg-secondary)] border-none rounded-lg pl-10 pr-4 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:ring-2 focus:ring-[var(--text-primary)]/10 outline-none transition-all"
                        />
                    </div>
                </div>
            </div>

            <div className="flex items-center gap-2 md:gap-4">
                <button
                    onClick={toggleTheme}
                    className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded-lg transition-all"
                >
                    {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                </button>

                <div className="relative">
                    <button
                        onClick={() => {
                            setIsNotificationsOpen(!isNotificationsOpen);
                            setIsProfileOpen(false);
                        }}
                        className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] rounded-lg transition-all relative"
                    >
                        <Bell className="w-5 h-5" />
                        {notifications.length > 0 && (
                            <span className="absolute top-2 right-2 w-2 h-2 bg-[var(--text-primary)] rounded-full border-2 border-[var(--bg-card)]" />
                        )}
                    </button>

                    {isNotificationsOpen && (
                        <>
                            <div className="fixed inset-0 z-10" onClick={() => setIsNotificationsOpen(false)} />
                            <div className="absolute right-0 mt-2 w-80 bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-2xl shadow-heavy z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                                <div className="px-4 py-3 border-b border-[var(--border-secondary)] flex items-center justify-between">
                                    <h3 className="text-[10px] font-black uppercase tracking-widest text-[var(--text-primary)]">System Alerts</h3>
                                    <span className="text-[10px] font-black bg-[var(--text-primary)] text-[var(--bg-primary)] px-2 py-0.5 rounded-full">{notifications.length}</span>
                                </div>

                                <div className="max-h-[400px] overflow-y-auto">
                                    {notifications.length > 0 ? (
                                        notifications.map((n: any) => (
                                            <button
                                                key={n.id}
                                                onClick={() => handleNotificationClick(n.path, n.id)}
                                                className="w-full text-left p-4 hover:bg-[var(--bg-tertiary)] transition-all border-b border-[var(--border-secondary)] last:border-0 group"
                                            >
                                                <div className="flex gap-3">
                                                    <div className="mt-1">
                                                        <n.icon className="w-4 h-4 text-[var(--text-primary)]" />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <p className="text-sm font-black text-[var(--text-primary)] leading-none group-hover:underline decoration-2 underline-offset-4">{n.title}</p>
                                                        <p className="text-xs text-[var(--text-secondary)] font-medium leading-relaxed">{n.message}</p>
                                                        <p className="text-[9px] text-[var(--text-tertiary)] font-black uppercase tracking-widest pt-1">{n.time}</p>
                                                    </div>
                                                </div>
                                            </button>
                                        ))
                                    ) : (
                                        <div className="py-12 flex flex-col items-center justify-center text-center px-6">
                                            <div className="w-12 h-12 bg-[var(--bg-tertiary)] rounded-2xl flex items-center justify-center mb-4 border border-[var(--border-primary)]">
                                                <CheckCircle2 className="w-6 h-6 text-[var(--text-tertiary)] opacity-50" />
                                            </div>
                                            <p className="text-[10px] font-black text-[var(--text-primary)] uppercase tracking-widest mb-1">Frequency Clear</p>
                                            <p className="text-[10px] text-[var(--text-tertiary)] font-bold uppercase tracking-tighter">No active signals detected</p>
                                        </div>
                                    )}
                                </div>

                                {notifications.length > 0 && (
                                    <button
                                        onClick={() => setNotifications([])}
                                        className="w-full py-3 text-[10px] font-black uppercase tracking-widest text-[var(--text-tertiary)] hover:text-[var(--text-primary)] bg-[var(--bg-secondary)] transition-all border-t border-[var(--border-primary)]"
                                    >
                                        Clear Priority Queue
                                    </button>
                                )}
                            </div>
                        </>
                    )}
                </div>

                <div className="h-8 w-px bg-[var(--border-primary)] mx-1 md:mx-2" />

                <div className="relative">
                    <button
                        onClick={() => {
                            setIsProfileOpen(!isProfileOpen);
                            setIsNotificationsOpen(false);
                        }}
                        className="flex items-center gap-3 p-1.5 md:p-2 rounded-xl hover:bg-[var(--bg-tertiary)] transition-all group"
                    >
                        <div className="text-right hidden xs:block">
                            <p className="text-[10px] text-[var(--text-tertiary)] font-black uppercase tracking-widest leading-none mb-1">Welcome</p>
                            <p className="text-sm font-black text-[var(--text-primary)] leading-none">{user?.full_name?.split(' ')[0] || 'User'}</p>
                            <p className="text-[9px] text-[var(--text-tertiary)] font-black uppercase tracking-widest mt-1">LVL {user?.current_level || 1} • {user?.xp || 0} XP</p>
                        </div>
                        <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-[var(--text-primary)] text-[var(--bg-primary)] flex items-center justify-center font-black transition-transform group-hover:scale-105 shadow-soft border border-[var(--border-primary)]">
                            {user?.full_name?.charAt(0) || <User className="w-5 h-5" />}
                        </div>
                    </button>

                    {isProfileOpen && (
                        <>
                            <div
                                className="fixed inset-0 z-10"
                                onClick={() => setIsProfileOpen(false)}
                            />
                            <div className="absolute right-0 mt-2 w-48 bg-[var(--bg-card)] border border-[var(--border-primary)] rounded-2xl shadow-heavy py-2 z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                                <div className="px-4 py-2 border-b border-[var(--border-secondary)] md:hidden">
                                    <p className="text-xs font-black text-[var(--text-primary)]">{user?.full_name}</p>
                                    <p className="text-[9px] text-[var(--text-tertiary)] font-black uppercase tracking-tighter">LVL {user?.current_level} • {user?.xp} XP</p>
                                </div>
                                <button
                                    onClick={() => {
                                        logout();
                                        setIsProfileOpen(false);
                                    }}
                                    className="w-full text-left px-4 py-2.5 text-sm font-black text-[var(--text-primary)] hover:bg-[var(--bg-tertiary)] transition-colors uppercase tracking-widest flex items-center gap-2"
                                >
                                    <span className="w-1.5 h-1.5 bg-[var(--text-primary)] rounded-full" />
                                    Logout
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </header>
    );
};

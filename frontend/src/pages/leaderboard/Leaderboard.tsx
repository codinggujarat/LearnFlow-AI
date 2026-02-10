import React, { useEffect, useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { Trophy, Crown, TrendingUp } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import axios from 'axios';

export const Leaderboard: React.FC = () => {
    const [topUsers, setTopUsers] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const token = localStorage.getItem('token');
                const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
                const response = await axios.get(`${apiUrl}/api/v1/users/leaderboard`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setTopUsers(response.data);
            } catch (err) {
                console.error('Leaderboard error:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchLeaderboard();
    }, []);

    const champions = topUsers.slice(0, 2);
    const challengers = topUsers.slice(2);

    return (
        <MainLayout>
            <div className="max-w-5xl mx-auto space-y-12 py-8">
                <header className="text-center space-y-4 px-4">
                    <div className="inline-flex p-3 md:p-4 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-2xl md:rounded-3xl mb-2 shadow-heavy">
                        <Trophy className="w-8 h-8 md:w-10 md:h-10" />
                    </div>
                    <h1 className="text-3xl md:text-5xl font-display font-black text-[var(--text-primary)] tracking-tight">Hall of Fame</h1>
                    <p className="text-[var(--text-secondary)] max-w-sm mx-auto uppercase text-[9px] md:text-[10px] font-black tracking-[0.2em] border-y border-[var(--border-primary)] py-3">
                        Celebrating the Elite 1% of Learners
                    </p>
                </header>

                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="h-64 bg-[var(--bg-tertiary)] rounded-3xl animate-pulse" />
                        <div className="h-64 bg-[var(--bg-tertiary)] rounded-3xl animate-pulse" />
                    </div>
                ) : (
                    <>
                        {/* Top 2 Champions */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 px-4">
                            {champions.map((user, index) => (
                                <TopCard
                                    key={user.id}
                                    rank={index + 1}
                                    user={user}
                                />
                            ))}
                        </div>

                        {/* Ranking Table */}
                        <div className="bg-[var(--bg-card)] rounded-2xl md:rounded-[2rem] border border-[var(--border-primary)] overflow-hidden shadow-soft mx-4">
                            <div className="overflow-x-auto">
                                <table className="w-full text-left border-collapse min-w-[500px] md:min-w-0">
                                    <thead>
                                        <tr className="bg-[var(--bg-secondary)] border-b border-[var(--border-primary)] text-[10px] font-black uppercase tracking-widest text-[var(--text-tertiary)]">
                                            <th className="px-4 md:px-8 py-4 md:py-5 w-fit">Rank</th>
                                            <th className="px-4 md:px-8 py-4 md:py-5">Learner</th>
                                            <th className="px-4 md:px-8 py-4 md:py-5 text-right">Experience</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-[var(--border-secondary)]">
                                        {challengers.map((user, index) => (
                                            <TableRow
                                                key={user.id}
                                                rank={index + 3}
                                                user={user}
                                            />
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </MainLayout>
    );
};

const TopCard = ({ rank, user }: any) => {
    const isFirst = rank === 1;
    return (
        <Card className={`relative p-8 overflow-hidden group transition-all duration-500 hover:-translate-y-2 border-none shadow-heavy ${isFirst
            ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
            : 'bg-[var(--bg-tertiary)] text-[var(--text-primary)]'}`}>
            <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-xs ${isFirst ? 'bg-[var(--bg-primary)] text-[var(--text-primary)]' : 'bg-[var(--text-primary)] text-[var(--bg-primary)]'}`}>
                    #{rank}
                </div>

                <div className="w-24 h-24 rounded-full bg-[var(--bg-primary)]/10 backdrop-blur-xl border-4 border-[var(--bg-primary)]/20 flex items-center justify-center font-black text-4xl shadow-heavy group-hover:scale-110 transition-transform duration-500">
                    {user.full_name?.charAt(0) || 'U'}
                </div>

                <div className="space-y-1">
                    <h3 className="text-xl md:text-2xl font-black font-display tracking-tight">{user.full_name}</h3>
                    <div className="flex items-center justify-center gap-2 text-[10px] font-bold uppercase tracking-widest opacity-60">
                        <TrendingUp className="w-3 h-3" />
                        Level {user.current_level} Learner
                    </div>
                </div>

                <div className="pt-4 border-t border-white/10 w-full">
                    <p className="text-2xl md:text-3xl font-black font-display">{user.xp?.toLocaleString()}</p>
                    <p className="text-[9px] md:text-[10px] font-bold uppercase tracking-widest opacity-60">Total XP</p>
                </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700">
                {isFirst ? <Crown className="w-48 h-48" /> : <Trophy className="w-48 h-48" />}
            </div>
            <div className="absolute top-0 right-0 p-4 opacity-50">
                {isFirst && <Crown className="w-6 h-6 animate-bounce" />}
            </div>
        </Card>
    );
};

const TableRow = ({ rank, user }: any) => (
    <tr className="group hover:bg-[var(--bg-tertiary)] transition-colors">
        <td className="px-8 py-5">
            <span className="text-sm font-black text-[var(--text-tertiary)] font-display group-hover:text-[var(--text-primary)] transition-colors">#{rank}</span>
        </td>
        <td className="px-8 py-5">
            <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-[var(--bg-tertiary)] group-hover:bg-[var(--bg-primary)] border border-[var(--border-primary)] flex items-center justify-center font-bold text-[var(--text-secondary)] transition-colors">
                    {user.full_name?.charAt(0) || 'U'}
                </div>
                <div>
                    <p className="font-bold text-[var(--text-primary)] text-sm">{user.full_name}</p>
                    <p className="text-xs text-[var(--text-tertiary)] font-medium tracking-wide">Level {user.current_level}</p>
                </div>
            </div>
        </td>
        <td className="px-8 py-5 text-right">
            <p className="font-black text-[var(--text-primary)] text-lg font-display">{user.xp?.toLocaleString()}</p>
            <p className="text-[10px] font-bold text-[var(--text-tertiary)] uppercase tracking-widest">XP points</p>
        </td>
    </tr>
);

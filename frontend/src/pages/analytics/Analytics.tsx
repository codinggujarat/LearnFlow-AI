import React, { useEffect, useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { BarChart3, TrendingUp, Clock, Target, Loader2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { ContributionGraph } from '../../components/analytics/ContributionGraph';
import axios from 'axios';

export const Analytics: React.FC = () => {
    const [user, setUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem('token');
                const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
                const response = await axios.get(`${apiUrl}/api/v1/users/me`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(response.data);
            } catch (err) {
                console.error('Error fetching analytics data:', err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchUser();
    }, []);

    if (isLoading) {
        return (
            <MainLayout>
                <div className="h-[calc(100vh-12rem)] flex items-center justify-center">
                    <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
                </div>
            </MainLayout>
        );
    }

    const contributionData = JSON.parse(user?.contribution_data || '{}');

    return (
        <MainLayout>
            <div className="space-y-6">
                <div className="flex items-center gap-2 text-zinc-400">
                    <BarChart3 className="w-4 h-4" />
                    <span className="text-sm">Analytics {' > '} Learning Progress</span>
                </div>

                <div className="flex flex-col gap-1">
                    <h1 className="text-2xl font-display font-black text-[var(--text-primary)]">Learning Analytics</h1>
                    <p className="text-[var(--text-secondary)]">Track your progress and visualize your growth over time.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Card className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-[var(--bg-tertiary)] text-[var(--text-primary)] rounded-xl group-hover:bg-[var(--text-primary)] group-hover:text-[var(--bg-primary)] transition-all">
                                <Clock className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-widest">Total Time</p>
                                <p className="text-2xl font-black text-[var(--text-primary)]">{user?.hours_learned || 0}h</p>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-[var(--bg-tertiary)] text-[var(--text-primary)] rounded-xl group-hover:bg-[var(--text-primary)] group-hover:text-[var(--bg-primary)] transition-all">
                                <Target className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-widest">Topics Done</p>
                                <p className="text-2xl font-black text-[var(--text-primary)]">{user?.topics_completed || 0}</p>
                            </div>
                        </div>
                    </Card>
                    <Card className="p-6">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-[var(--bg-tertiary)] text-[var(--text-primary)] rounded-xl group-hover:bg-[var(--text-primary)] group-hover:text-[var(--bg-primary)] transition-all">
                                <TrendingUp className="w-6 h-6" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-[var(--text-tertiary)] uppercase tracking-widest">Current XP</p>
                                <p className="text-2xl font-black text-[var(--text-primary)]">{user?.xp || 0}</p>
                            </div>
                        </div>
                    </Card>
                </div>

                <ContributionGraph data={contributionData} streak={user?.daily_streak || 0} xp={user?.xp || 0} />

                <Card className="p-8 flex flex-col items-center justify-center min-h-[400px] border-dashed border-[var(--border-primary)] bg-transparent shadow-none">
                    <BarChart3 className="w-12 h-12 text-[var(--text-tertiary)]/20 mb-4" />
                    <h3 className="text-lg font-black text-[var(--text-primary)]">Progress Charts Soon</h3>
                    <p className="text-[var(--text-tertiary)] text-center max-w-sm mt-2 font-medium">
                        We're crafting advanced monochrome visualizations to track your cognitive growth with elite precision.
                    </p>
                </Card>
            </div>
        </MainLayout>
    );
};

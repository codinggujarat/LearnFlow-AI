import React, { useEffect, useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import {
    Zap,
    CheckCircle2,
    Clock,
    TrendingUp,
    ArrowRight,
    ExternalLink,
    Loader2
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { SEOHead } from '../../components/seo/SEOHead';

export const Dashboard: React.FC = () => {
    const [user, setUser] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [recommendations, setRecommendations] = useState<any[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const token = localStorage.getItem('token');
                const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
                const response = await axios.get(`${apiUrl}/api/v1/users/me`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setUser(response.data);

                // Parse recommendations
                try {
                    const recs = JSON.parse(response.data.recommendations || '[]');
                    if (recs.length > 0) {
                        setRecommendations(recs);
                    } else {
                        // Trigger generation if empty
                        const genResponse = await axios.post(`${apiUrl}/api/v1/users/me/recommendations`, {}, {
                            headers: { Authorization: `Bearer ${token}` }
                        });
                        setRecommendations(JSON.parse(genResponse.data.recommendations || '[]'));
                    }
                } catch (e) {
                    console.error('Failed to parse/gen recommendations', e);
                }
            } catch (err) {
                console.error('Error fetching user data:', err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchUser();
    }, []);

    const handleRecommendClick = (_title: string) => {
        navigate('/learn');
    };

    if (isLoading) {
        return (
            <MainLayout>
                <div className="h-[calc(100vh-12rem)] flex items-center justify-center">
                    <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
                </div>
            </MainLayout>
        );
    }

    const firstName = user?.full_name?.split(' ')[0] || 'Learning';

    const courseSchema = {
        "@context": "https://schema.org",
        "@type": "Course",
        "name": "Full Stack Development with AI",
        "description": "Master modern web development using AI tools and techniques.",
        "provider": {
            "@type": "Organization",
            "name": "LearnFlow AI",
            "sameAs": "https://learnflow.ai"
        }
    };

    return (
        <MainLayout>
            <SEOHead
                title="Dashboard"
                description="Track your learning progress, streaks, and recommendations."
                structuredData={courseSchema}
            />
            <div className="space-y-8">
                {/* Welcome Section */}
                <section className="bg-[var(--text-primary)] rounded-2xl md:rounded-3xl p-6 md:p-10 text-[var(--bg-primary)] relative overflow-hidden shadow-heavy border border-[var(--border-primary)]">
                    <div className="relative z-10">
                        <h2 className="text-2xl md:text-4xl font-display font-black mb-3 tracking-tight">Welcome back, {firstName}! </h2>
                        <p className="opacity-70 max-w-md font-medium text-base md:text-lg leading-relaxed">
                            {user?.daily_streak > 0
                                ? `You've maintained a ${user.daily_streak}-day learning streak. The elite 1% awaits.`
                                : "Initialize your learning sequence today and start your first streak."}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 mt-8 md:mt-10">
                            <Button
                                onClick={() => navigate('/learn')}
                                className="bg-[var(--bg-primary)] text-[var(--text-primary)] border-none hover:scale-105 transition-all px-6 md:px-8 py-5 md:py-7 text-xs md:text-sm font-black uppercase tracking-widest shadow-heavy"
                            >
                                Continue Learning
                            </Button>
                            <Button
                                onClick={() => navigate('/achievements')}
                                variant="ghost"
                                className="text-[var(--bg-primary)] border-2 border-[var(--bg-primary)]/20 hover:border-[var(--bg-primary)] hover:bg-[var(--bg-primary)]/5 px-6 md:px-8 py-5 md:py-7 text-xs md:text-sm font-black uppercase tracking-widest transition-all"
                            >
                                View achievements
                            </Button>
                        </div>
                    </div>
                    <div className="absolute right-0 top-0 h-full w-1/3 opacity-5 hidden lg:block">
                        <Zap className="h-full w-full scale-150 translate-x-12 translate-y-12 text-[var(--bg-primary)]" />
                    </div>
                </section>
                Line 107 in the original file is empty. So I keep it empty or just end here.

                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    <StatCard icon={Clock} label="Hours Learned" value={user?.hours_learned || "0"} trend="+0%" color="bg-[var(--text-primary)] text-[var(--bg-primary)]" />
                    <StatCard icon={CheckCircle2} label="Topics Done" value={user?.topics_completed || "0"} trend="+0 new" color="bg-[var(--bg-tertiary)] text-[var(--text-primary)]" />
                    <StatCard icon={TrendingUp} label="Current Level" value={user?.current_level || "1"} trend="Elite" color="bg-[var(--text-primary)] text-[var(--bg-primary)]" />
                    <StatCard icon={Zap} label="Daily Streak" value={`${user?.daily_streak || 0} days`} trend="Active" color="bg-[var(--bg-tertiary)] text-[var(--text-primary)]" />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Recent Activity */}
                    <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center justify-between">
                            <h3 className="text-lg font-black text-[var(--text-primary)] uppercase tracking-widest">Recent Activity</h3>
                            <button className="text-xs font-black text-[var(--text-primary)] hover:underline uppercase tracking-widest">View All</button>
                        </div>
                        <div className="bg-[var(--bg-card)] rounded-xl border border-[var(--border-primary)] divide-y divide-[var(--border-secondary)] shadow-soft overflow-hidden">
                            <ActivityItem
                                title="Welcome to LearnFlow AI!"
                                time="Just now"
                                type="learning"
                            />
                            <ActivityItem
                                title="Explore the AI Assistant"
                                time="Ready to help"
                                type="tool"
                                onClick={() => navigate('/learn')}
                            />
                        </div>
                    </div>

                    {/* Recommendations */}
                    <div className="space-y-4">
                        <h3 className="text-lg font-bold text-[var(--text-primary)]">Recommended For You</h3>
                        <div className="space-y-4">
                            {recommendations.length > 0 ? (
                                recommendations.map((rec, i) => (
                                    <RecommendationCard
                                        key={i}
                                        title={rec.title}
                                        desc={rec.desc}
                                        lessons={rec.lessons}
                                        onClick={() => handleRecommendClick(rec.title)}
                                    />
                                ))
                            ) : (
                                <div className="p-8 border-2 border-dashed border-[var(--border-primary)] rounded-2xl text-center">
                                    <p className="text-sm text-[var(--text-tertiary)]">Tailoring your experience...</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

const StatCard = ({ icon: Icon, label, value, trend, color }: any) => (
    <div className="bg-[var(--bg-card)] p-6 rounded-xl border border-[var(--border-primary)] shadow-soft hover:shadow-medium transition-all group overflow-hidden relative">
        <div className="flex items-start justify-between">
            <div className={`p-2.5 rounded-xl ${color} shadow-sm group-hover:scale-110 transition-transform`}>
                <Icon className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-black uppercase tracking-tighter text-[var(--text-tertiary)] border border-[var(--border-primary)] px-2 py-0.5 rounded-md">
                {trend}
            </span>
        </div>
        <div className="mt-4">
            <p className="text-sm font-medium text-[var(--text-secondary)]">{label}</p>
            <p className="text-2xl font-bold text-[var(--text-primary)] mt-1">{value}</p>
        </div>
    </div>
);

const ActivityItem = ({ title, time, type, onClick }: any) => (
    <div
        onClick={onClick}
        className={`p-4 flex items-center justify-between hover:bg-[var(--bg-secondary)] transition-all ${onClick ? 'cursor-pointer' : ''}`}
    >
        <div className="flex items-center gap-4">
            <div className={`w-2 h-2 rounded-full ${type === 'learning' ? 'bg-[var(--text-tertiary)]' : 'bg-[var(--text-primary)]'}`} />
            <div>
                <p className="text-sm font-black text-[var(--text-primary)]">{title}</p>
                <p className="text-[10px] text-[var(--text-tertiary)] font-bold uppercase tracking-widest">{time}</p>
            </div>
        </div>
        <ArrowRight className="w-4 h-4 text-[var(--text-tertiary)]" />
    </div>
);

const RecommendationCard = ({ title, desc, lessons, onClick }: any) => (
    <div
        onClick={onClick}
        className="bg-[var(--bg-card)] p-5 rounded-2xl border border-[var(--border-primary)] shadow-soft hover:border-[var(--text-primary)] hover:shadow-heavy transition-all cursor-pointer group"
    >
        <h4 className="font-black text-[var(--text-primary)] group-hover:underline transition-all leading-tight">{title}</h4>
        <p className="text-xs text-[var(--text-secondary)] mt-2 line-clamp-2 font-medium">{desc}</p>
        <div className="flex items-center justify-between mt-6">
            <span className="text-[10px] font-black text-[var(--text-tertiary)] uppercase tracking-widest leading-none border-b border-[var(--border-primary)] pb-1">{lessons} lessons</span>
            <ExternalLink className="w-4 h-4 text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] transition-colors" />
        </div>
    </div>
);

import React, { useEffect, useState } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { Medal, Trophy, Award, GraduationCap, Star, ShieldCheck, Zap, Loader2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import axios from 'axios';

export const Achievements: React.FC = () => {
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
                console.error('Error fetching user data:', err);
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

    const unlockedBadges = JSON.parse(user?.achievements || '[]');
    const certificates = JSON.parse(user?.certificates || '[]');
    const nextLevelXp = (user?.current_level || 1) * 1000;
    const progressXp = user?.xp || 0;
    const progressPercent = Math.min((progressXp / nextLevelXp) * 100, 100);

    return (
        <MainLayout>
            <div className="space-y-10">
                <header className="flex flex-col gap-1 px-4 md:px-0">
                    <h1 className="text-2xl md:text-3xl font-display font-black text-[var(--text-primary)]">Your Achievements</h1>
                    <p className="text-[var(--text-secondary)] text-base md:text-lg">Celebrate your progress and showcase your technical mastery.</p>
                </header>

                {/* Level Progress */}
                <Card className="p-6 md:p-8 bg-[var(--text-primary)] text-[var(--bg-primary)] relative overflow-hidden shadow-heavy border-none mx-4 md:mx-0">
                    <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-4">
                                <div className="p-3 md:p-4 bg-[var(--bg-primary)]/10 backdrop-blur-md rounded-xl md:rounded-2xl">
                                    <Star className="w-6 h-6 md:w-8 md:h-8 text-[var(--bg-primary)] fill-[var(--bg-primary)]" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] md:text-sm font-black text-[var(--bg-primary)]/60 uppercase tracking-widest">Mastery Level</p>
                                    <h2 className="text-3xl md:text-4xl font-black">Level {user?.current_level || 1}</h2>
                                </div>
                            </div>
                            <div className="w-full lg:w-80 h-3 bg-[var(--bg-primary)]/10 rounded-full overflow-hidden border border-[var(--bg-primary)]/10">
                                <div className="h-full bg-[var(--bg-primary)] shadow-lg" style={{ width: `${progressPercent}%` }}></div>
                            </div>
                            <p className="text-[10px] md:text-sm text-[var(--bg-primary)]/80 font-bold uppercase tracking-wider">{progressXp.toLocaleString()} / {nextLevelXp.toLocaleString()} XP to next level</p>
                        </div>
                        <div className="grid grid-cols-3 md:flex gap-2 md:gap-4">
                            <StatBox label="Badges" value={unlockedBadges.length} />
                            <StatBox label="Certs" value={certificates.length} />
                            <StatBox label="Rank" value="Top 1%" />
                        </div>
                    </div>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 px-4 md:px-0">
                    {/* Badges Section */}
                    <div className="lg:col-span-2 space-y-6">
                        <h3 className="text-lg md:text-xl font-black text-[var(--text-primary)] flex items-center gap-2">
                            <Medal className="w-5 h-5 text-[var(--text-tertiary)]" />
                            Unlocked Badges
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            <BadgeItem icon={Zap} label="Fast Learner" color="bg-[var(--text-primary)] text-[var(--bg-primary)]" unlocked={unlockedBadges.includes('fast-learner')} />
                            <BadgeItem icon={ShieldCheck} label="Security Guru" color="bg-[var(--text-primary)] text-[var(--bg-primary)]" unlocked={unlockedBadges.includes('security-guru')} />
                            <BadgeItem icon={GraduationCap} label="Polyglot" color="bg-[var(--text-primary)] text-[var(--bg-primary)]" unlocked={unlockedBadges.includes('polyglot')} />
                            <BadgeItem icon={Award} label="Top Contributor" color="bg-[var(--text-primary)] text-[var(--bg-primary)]" unlocked={unlockedBadges.includes('top-contributor')} />
                            <BadgeItem icon={Trophy} label="Champion" color="bg-zinc-400" unlocked={unlockedBadges.includes('champion')} />
                            <BadgeItem icon={Star} label="Rising Star" color="bg-zinc-400" unlocked={unlockedBadges.includes('rising-star')} />
                        </div>
                    </div>

                    {/* Certificates */}
                    <div className="space-y-6">
                        <h3 className="text-lg md:text-xl font-black text-[var(--text-primary)] flex items-center gap-2">
                            <GraduationCap className="w-5 h-5 text-[var(--text-tertiary)]" />
                            Certificates
                        </h3>
                        <div className="space-y-4">
                            {certificates.length > 0 ? (
                                certificates.map((cert: any, i: number) => (
                                    <CertificateCard key={i} title={cert.title} date={cert.date} />
                                ))
                            ) : (
                                <div className="p-8 border-2 border-dashed border-[var(--border-primary)] rounded-2xl flex flex-col items-center justify-center text-center">
                                    <Award className="w-10 h-10 text-[var(--border-primary)] mb-2" />
                                    <p className="text-xs font-medium text-[var(--text-tertiary)] italic">Earn certificates by mastering specializations.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
};

const StatBox = ({ label, value }: any) => (
    <div className="px-3 md:px-6 py-3 md:py-4 bg-[var(--bg-primary)]/10 backdrop-blur-sm rounded-xl md:rounded-2xl text-center border border-[var(--bg-primary)]/5 flex-1 min-w-0">
        <p className="text-[8px] md:text-[10px] font-black text-[var(--bg-primary)]/60 mb-1 uppercase tracking-widest leading-none truncate">{label}</p>
        <p className="text-lg md:text-2xl font-black leading-none">{value}</p>
    </div>
);

const BadgeItem = ({ icon: Icon, label, color, unlocked }: any) => (
    <Card className={`p-4 flex flex-col items-center text-center gap-3 transition-all ${unlocked ? 'hover:scale-105 hover:shadow-lg' : 'opacity-40 grayscale'}`}>
        <div className={`p-4 rounded-2xl ${unlocked ? color : 'bg-zinc-200'} text-white shadow-lg`}>
            <Icon className="w-8 h-8" />
        </div>
        <span className="text-xs font-bold text-zinc-700">{label}</span>
    </Card>
);

const CertificateCard = ({ title, date }: any) => (
    <Card className="p-5 border-l-4 border-l-[var(--text-primary)] group hover:translate-x-1 transition-all cursor-pointer bg-[var(--bg-card)]">
        <h4 className="font-bold text-[var(--text-primary)] group-hover:underline transition-all underline-offset-4 decoration-2">{title}</h4>
        <div className="flex items-center justify-between mt-4">
            <span className="text-[10px] font-black text-[var(--text-tertiary)] uppercase">{date}</span>
            <span className="text-[10px] font-black text-[var(--text-primary)] uppercase tracking-widest hover:underline">View PDF</span>
        </div>
    </Card>
);

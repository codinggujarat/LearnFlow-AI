import React, { useState, useEffect } from 'react';
import { MainLayout } from '../../components/layout/MainLayout';
import { Settings as SettingsIcon, User, Bell, Shield, Palette, Loader2, Save, CheckCircle2 } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import axios from 'axios';

import { useAuth } from '../../store/AuthContext';
import { useTheme } from '../../store/ThemeContext';
import { ChangePasswordModal } from '../../components/settings/ChangePasswordModal';
import { DeleteAccountModal } from '../../components/settings/DeleteAccountModal';

type SettingsTab = 'profile' | 'notifications' | 'security' | 'appearance';

export const SettingsPage: React.FC = () => {
    const { user, refreshUser } = useAuth();
    const { theme, setTheme } = useTheme();
    const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
    const [isSaving, setIsSaving] = useState(false);
    const [saveSuccess, setSaveSuccess] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [showDeleteModal, setShowDeleteModal] = useState(false);

    // Form states
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        learning_level: 'beginner',
        preferred_language: 'english'
    });

    useEffect(() => {
        if (user) {
            setFormData({
                full_name: user.full_name || '',
                email: user.email || '',
                learning_level: user.learning_level || 'beginner',
                preferred_language: user.preferred_language || 'english'
            });
        }
    }, [user]);

    const handleSave = async () => {
        setIsSaving(true);
        setSaveSuccess(false);
        try {
            const token = localStorage.getItem('token');
            const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
            await axios.put(`${apiUrl}/api/v1/users/me`, formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            await refreshUser();
            setSaveSuccess(true);
            setTimeout(() => setSaveSuccess(false), 3000);
        } catch (err) {
            console.error('Error updating settings:', err);
            alert('Failed to update settings');
        } finally {
            setIsSaving(false);
        }
    };

    if (!user) {
        return (
            <MainLayout>
                <div className="h-[calc(100vh-12rem)] flex items-center justify-center">
                    <Loader2 className="w-8 h-8 text-brand-primary animate-spin" />
                </div>
            </MainLayout>
        );
    }

    return (
        <MainLayout>
            <div className="max-w-4xl space-y-8 py-4 transition-all duration-300">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[var(--text-tertiary)]">
                        <SettingsIcon className="w-4 h-4" />
                        <span className="text-sm">Account Settings</span>
                    </div>
                    <h1 className="text-2xl font-display font-bold text-[var(--text-primary)]">Settings</h1>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-1 space-y-1">
                        <SettingNav
                            active={activeTab === 'profile'}
                            icon={User}
                            label="Profile"
                            onClick={() => setActiveTab('profile')}
                        />
                        <SettingNav
                            active={activeTab === 'notifications'}
                            icon={Bell}
                            label="Notifications"
                            onClick={() => setActiveTab('notifications')}
                        />
                        <SettingNav
                            active={activeTab === 'security'}
                            icon={Shield}
                            label="Security"
                            onClick={() => setActiveTab('security')}
                        />
                        <SettingNav
                            active={activeTab === 'appearance'}
                            icon={Palette}
                            label="Appearance"
                            onClick={() => setActiveTab('appearance')}
                        />
                    </div>

                    <div className="md:col-span-3">
                        <Card className="p-8 space-y-8">
                            {activeTab === 'profile' && (
                                <>
                                    <div className="flex items-center justify-between border-b pb-4 border-[var(--border-secondary)]">
                                        <h3 className="text-lg font-black text-[var(--text-primary)]">Profile Information</h3>
                                        {saveSuccess && (
                                            <div className="flex items-center gap-2 text-[var(--text-primary)] text-sm font-black uppercase tracking-widest animate-in fade-in slide-in-from-right-4">
                                                <CheckCircle2 className="w-4 h-4" />
                                                Saved
                                            </div>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-[var(--text-secondary)] uppercase tracking-tight">Full Name</label>
                                            <input
                                                type="text"
                                                value={formData.full_name}
                                                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                                                className="w-full p-2.5 border border-[var(--border-primary)] rounded-xl bg-[var(--bg-secondary)] text-[var(--text-primary)] text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
                                                placeholder="Enter your name"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-[var(--text-secondary)] uppercase tracking-tight">Email Address</label>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full p-2.5 border border-[var(--border-primary)] rounded-xl bg-[var(--bg-secondary)] text-[var(--text-primary)] text-sm focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary outline-none transition-all"
                                                placeholder="your@email.com"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-[var(--text-secondary)] uppercase tracking-tight">Learning Level</label>
                                            <select
                                                value={formData.learning_level}
                                                onChange={(e) => setFormData({ ...formData, learning_level: e.target.value })}
                                                className="w-full p-2.5 border border-[var(--border-primary)] rounded-xl bg-[var(--bg-secondary)] text-[var(--text-primary)] text-sm focus:ring-2 focus:ring-[var(--text-primary)]/10 focus:border-[var(--text-primary)] outline-none transition-all appearance-none font-bold"
                                            >
                                                <option value="beginner">Beginner</option>
                                                <option value="intermediate">Intermediate</option>
                                                <option value="advanced">Advanced</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-[var(--text-secondary)] uppercase tracking-tight">Preferred Language</label>
                                            <select
                                                value={formData.preferred_language}
                                                onChange={(e) => setFormData({ ...formData, preferred_language: e.target.value })}
                                                className="w-full p-2.5 border border-[var(--border-primary)] rounded-xl bg-[var(--bg-secondary)] text-[var(--text-primary)] text-sm focus:ring-2 focus:ring-[var(--text-primary)]/10 focus:border-[var(--text-primary)] outline-none transition-all appearance-none font-bold"
                                            >
                                                <option value="english">English</option>
                                                <option value="spanish">Spanish</option>
                                                <option value="french">French</option>
                                                <option value="german">German</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="pt-4 flex justify-end">
                                        <button
                                            onClick={handleSave}
                                            disabled={isSaving}
                                            className="px-6 py-2.5 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-xl text-xs font-black uppercase tracking-widest hover:brightness-110 transition-all shadow-heavy flex items-center gap-2 disabled:opacity-50"
                                        >
                                            {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                                            Save Changes
                                        </button>
                                    </div>
                                </>
                            )}

                            {activeTab === 'notifications' && (
                                <div className="space-y-6 text-center py-12">
                                    <Bell className="w-12 h-12 text-[var(--bg-tertiary)] mx-auto" />
                                    <div className="space-y-2">
                                        <h3 className="text-lg font-black text-[var(--text-primary)] leading-none">Notifications</h3>
                                        <p className="text-[var(--text-tertiary)] text-sm font-medium">Configure how you want to be notified of learning milestones.</p>
                                    </div>
                                    <div className="max-w-xs mx-auto space-y-4 text-left">
                                        <NotificationToggle label="Email Summaries" checked />
                                        <NotificationToggle label="In-app Alerts" checked />
                                        <NotificationToggle label="Marketing Updates" />
                                    </div>
                                </div>
                            )}

                            {activeTab === 'security' && (
                                <div className="space-y-8">
                                    <h3 className="text-lg font-black text-[var(--text-primary)] border-b pb-4 border-[var(--border-secondary)] leading-none uppercase tracking-widest text-[10px]">Security Settings</h3>
                                    <div className="space-y-4">
                                        <div className="p-4 bg-[var(--bg-tertiary)] rounded-xl border border-[var(--border-primary)] flex gap-4">
                                            <Shield className="w-6 h-6 text-[var(--text-primary)] shrink-0" />
                                            <div className="space-y-1">
                                                <p className="text-sm font-black text-[var(--text-primary)]">Two-Factor Authentication</p>
                                                <p className="text-xs text-[var(--text-tertiary)] font-medium">Add an extra layer of security to your account.</p>
                                            </div>
                                        </div>
                                        <div className="space-y-4 pt-4 flex flex-col items-start">
                                            <button
                                                onClick={() => setShowPasswordModal(true)}
                                                className="text-sm font-black text-[var(--text-primary)] hover:underline uppercase tracking-tight"
                                            >
                                                Change Password
                                            </button>
                                            <button
                                                onClick={() => setShowDeleteModal(true)}
                                                className="text-sm font-black text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:underline uppercase tracking-tight"
                                            >
                                                Delete Account
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {activeTab === 'appearance' && (
                                <div className="space-y-8">
                                    <h3 className="text-lg font-bold text-[var(--text-primary)] border-b pb-4 border-[var(--border-secondary)]">Appearance</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <ThemeCard
                                            label="Light Mode"
                                            active={theme === 'light'}
                                            onClick={() => setTheme('light')}
                                        />
                                        <ThemeCard
                                            label="Dark Mode"
                                            active={theme === 'dark'}
                                            onClick={() => setTheme('dark')}
                                        />
                                    </div>
                                </div>
                            )}
                        </Card>
                    </div>
                </div>
            </div>
            <ChangePasswordModal isOpen={showPasswordModal} onClose={() => setShowPasswordModal(false)} />
            <DeleteAccountModal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} />
        </MainLayout>
    );
};

const SettingNav = ({ icon: Icon, label, active, onClick }: any) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-black transition-all ${active
            ? 'bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-heavy translate-x-1'
            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]'
            }`}>
        <Icon className="w-4 h-4" />
        {label}
    </button>
);

const NotificationToggle = ({ label, checked }: any) => (
    <div className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-primary)]">
        <span className="text-sm font-black text-[var(--text-primary)]">{label}</span>
        <div className={`w-10 h-6 rounded-full p-1 transition-all ${checked ? 'bg-[var(--text-primary)]' : 'bg-zinc-300 dark:bg-zinc-700'}`}>
            <div className={`w-4 h-4 bg-[var(--bg-primary)] rounded-full transition-all ${checked ? 'translate-x-4' : ''}`} />
        </div>
    </div>
);

const ThemeCard = ({ label, active, onClick }: any) => (
    <div
        onClick={onClick}
        className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${active ? 'border-[var(--text-primary)] bg-[var(--text-primary)]/5' : 'border-[var(--border-primary)] hover:border-[var(--border-secondary)]'}`}
    >
        <div className={`aspect-video rounded-lg mb-3 shadow-inner ${label === 'Light Mode' ? 'bg-white border border-zinc-200' : 'bg-zinc-900 border border-zinc-800'}`}>
            <div className="p-2 space-y-1">
                <div className={`h-1.5 w-8 rounded ${label === 'Light Mode' ? 'bg-zinc-100' : 'bg-zinc-800'}`} />
                <div className={`h-1.5 w-12 rounded ${label === 'Light Mode' ? 'bg-zinc-50' : 'bg-zinc-700'}`} />
            </div>
        </div>
        <p className="text-sm font-bold text-[var(--text-primary)] text-center">{label}</p>
    </div>
);

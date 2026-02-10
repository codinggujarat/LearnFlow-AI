import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import { useAuth } from '../../store/AuthContext';
import axios from 'axios';

export const Login: React.FC = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const formData = new FormData();
            formData.append('username', email);
            formData.append('password', password);

            const response = await axios.post(`${import.meta.env.VITE_API_URL}/api/v1/auth/login`, formData);
            login(response.data.access_token);
            navigate('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.detail || 'Failed to login. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout
            title="Welcome Back"
            subtitle="Sign in to your LearnFlow AI account"
        >
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                    <div className="p-3 text-[10px] font-black uppercase tracking-widest text-[var(--text-primary)] bg-[var(--bg-secondary)] rounded-xl border-2 border-[var(--text-primary)]/10 animate-shake">
                        {error}
                    </div>
                )}
                <Input
                    id="email"
                    label="Email Address"
                    type="email"
                    placeholder="your@example.com"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                    id="password"
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <input id="remember" type="checkbox" className="h-4 w-4 text-[var(--text-primary)] rounded border-[var(--border-primary)] focus:ring-[var(--text-primary)]" />
                        <label htmlFor="remember" className="ml-2 text-xs font-bold text-[var(--text-secondary)] uppercase tracking-tight">Remember me</label>
                    </div>
                    <Link to="/forgot-password" alt-text="Forgot password" className="text-xs font-black text-[var(--text-primary)] uppercase tracking-widest hover:underline">
                        Forgot password?
                    </Link>
                </div>
                <Button type="submit" className="w-full h-12 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-xl font-black uppercase tracking-[0.2em] shadow-heavy" isLoading={loading}>
                    Authorize
                </Button>
            </form>
            <p className="text-center text-[10px] text-[var(--text-tertiary)] pt-6 font-black uppercase tracking-widest">
                Don't have an account?{' '}
                <Link to="/signup" className="text-[var(--text-primary)] hover:underline">
                    Create Identity
                </Link>
            </p>
        </AuthLayout>
    );
};

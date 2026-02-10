import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../../components/layout/AuthLayout';
import { Input } from '../../components/ui/Input';
import { Button } from '../../components/ui/Button';
import axios from 'axios';

export const Signup: React.FC = () => {
    const [formData, setFormData] = useState({
        email: '',
        full_name: '',
        password: '',
        confirm_password: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.password !== formData.confirm_password) {
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        setError('');

        const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        try {
            await axios.post(`${apiUrl}/api/v1/auth/signup`, {
                email: formData.email,
                full_name: formData.full_name,
                password: formData.password,
            });
            navigate('/login');
        } catch (err: any) {
            console.error('Signup error:', err);
            const detail = err.response?.data?.detail;
            const message = typeof detail === 'string' ? detail :
                (Array.isArray(detail) ? detail[0]?.msg : 'Failed to connect to backend.');
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
    };

    return (
        <AuthLayout
            title="Create Account"
            subtitle="Join LearnFlow AI and start learning smarter"
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                    <div className="p-3 text-[10px] font-black uppercase tracking-widest text-[var(--text-primary)] bg-[var(--bg-secondary)] rounded-xl border-2 border-[var(--text-primary)]/10 animate-shake">
                        {error}
                    </div>
                )}
                <Input
                    id="full_name"
                    label="Full Name"
                    type="text"
                    placeholder="John Doe"
                    required
                    value={formData.full_name}
                    onChange={handleChange}
                />
                <Input
                    id="email"
                    label="Email Address"
                    type="email"
                    placeholder="your@example.com"
                    required
                    value={formData.email}
                    onChange={handleChange}
                />
                <Input
                    id="password"
                    label="Password"
                    type="password"
                    placeholder="••••••••"
                    required
                    value={formData.password}
                    onChange={handleChange}
                />
                <Input
                    id="confirm_password"
                    label="Confirm Password"
                    type="password"
                    placeholder="••••••••"
                    required
                    value={formData.confirm_password}
                    onChange={handleChange}
                />
                <Button type="submit" className="w-full h-12 mt-6 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-xl font-black uppercase tracking-[0.2em] shadow-heavy" isLoading={loading}>
                    Register Identity
                </Button>
            </form>
            <p className="text-center text-[10px] text-[var(--text-tertiary)] pt-6 font-black uppercase tracking-widest">
                Already have an account?{' '}
                <Link to="/login" className="text-[var(--text-primary)] hover:underline">
                    Authenticate
                </Link>
            </p>
        </AuthLayout>
    );
};

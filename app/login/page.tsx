'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@/lib/supabase/client';
import Link from 'next/link';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');

        const supabase = createBrowserClient();
        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            setError('ایمیل یا رمز عبور اشتباه است.');
            setIsLoading(false);
        } else {
            router.push('/admin');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-scientific px-6 py-16">
            <div className="w-full max-w-md">
                {/* Card */}
                <div className="bg-white rounded-3xl shadow-xl border border-brand-dark/5 overflow-hidden">
                    {/* Top accent */}
                    <div className="h-1.5 bg-gradient-to-l from-brand-cyan to-brand-gold" />

                    <div className="p-8 md:p-10">
                        {/* Logo area */}
                        <div className="text-center mb-8">
                            <div className="w-16 h-16 bg-brand-dark rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg">
                                <span className="text-brand-gold font-black text-2xl">ل</span>
                            </div>
                            <h1 className="text-2xl font-black text-brand-dark">ورود به پنل مدیریت</h1>
                            <p className="text-brand-muted text-sm mt-2 font-medium">لیان نانو زیست</p>
                        </div>

                        {error && (
                            <div className="bg-red-50 text-red-600 p-3.5 rounded-xl mb-6 text-sm font-bold text-center border border-red-100">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleLogin} className="space-y-5">
                            <div>
                                <label className="block text-sm font-bold text-brand-dark mb-2">ایمیل</label>
                                <input
                                    required
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full px-4 py-3.5 rounded-xl border border-brand-dark/10 bg-brand-soft/50 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan outline-none transition font-medium text-left"
                                    dir="ltr"
                                    placeholder="admin@lyannanozist.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-brand-dark mb-2">رمز عبور</label>
                                <input
                                    required
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full px-4 py-3.5 rounded-xl border border-brand-dark/10 bg-brand-soft/50 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan outline-none transition font-medium text-left"
                                    dir="ltr"
                                    placeholder="••••••••"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-brand-cyan text-white py-4 rounded-2xl font-bold hover:bg-brand-dark transition-all duration-300 shadow-lg shadow-brand-cyan/20 disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'در حال ورود...' : 'ورود'}
                            </button>
                        </form>

                        <div className="mt-8 text-center">
                            <Link
                                href="/"
                                className="text-sm font-medium text-brand-muted hover:text-brand-cyan transition"
                            >
                                ← بازگشت به سایت
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createBrowserClient } from '@/lib/supabase/client';
import { authFetch } from '@/lib/auth-fetch';
import type { Message } from '@/lib/types';

type AuthUser = {
    email?: string | null;
};

export default function AdminDashboard() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState<AuthUser | null>(null);
    const router = useRouter();
    const supabase = createBrowserClient();

    const fetchMessages = useCallback(async () => {
        const res = await authFetch('/api/admin/messages');
        if (res.status === 401) {
            router.push('/login');
            return;
        }
        const json = (await res.json().catch(() => ({}))) as {
            ok?: boolean;
            data?: Message[];
        };
        if (json.ok && Array.isArray(json.data)) {
            setMessages(json.data);
        }
        setIsLoading(false);
    }, [router]);

    useEffect(() => {
        const checkUser = async () => {
            const {
                data: { session },
            } = await supabase.auth.getSession();

            if (!session) {
                router.push('/login');
            } else {
                setUser(session.user);
                fetchMessages();
            }
        };

        checkUser();

        const { data: authListener } = supabase.auth.onAuthStateChange((event) => {
            if (event === 'SIGNED_OUT') {
                router.push('/login');
            }
        });

        return () => {
            authListener.subscription.unsubscribe();
        };
    }, [router, fetchMessages, supabase.auth]);

    const markAsRead = async (id: number) => {
        const res = await authFetch('/api/admin/messages', {
            method: 'PATCH',
            body: JSON.stringify({ id, status: 'read' }),
        });
        if (res.ok) {
            setMessages((prev) =>
                prev.map((msg) => (msg.id === id ? { ...msg, status: 'read' } : msg))
            );
        }
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/login');
    };

    if (isLoading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-brand-soft">
                <div className="text-brand-dark font-bold text-xl animate-pulse">در حال بررسی دسترسی...</div>
            </div>
        );
    }

    const unreadCount = messages.filter((m) => m.status === 'unread').length;

    return (
        <div className="min-h-screen bg-brand-soft/60">
            <div className="container mx-auto px-6 py-10 max-w-6xl">

                {/* Header bar */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 bg-white p-6 rounded-2xl shadow-sm border border-brand-dark/5">
                    <div>
                        <h1 className="text-2xl font-black text-brand-dark">پنل مدیریت</h1>
                        <p className="text-brand-muted text-sm mt-1 font-medium">خوش آمدید، {user.email}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Link
                            href="/admin/posts"
                            className="bg-brand-cyan/10 text-brand-cyan px-4 py-2 rounded-xl font-bold text-sm hover:bg-brand-cyan hover:text-white transition"
                        >
                            مدیریت مقالات
                        </Link>
                        <Link
                            href="/"
                            className="bg-brand-dark/5 text-brand-dark px-4 py-2 rounded-xl font-bold text-sm hover:bg-brand-dark/10 transition"
                        >
                            سایت اصلی
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="bg-red-50 text-red-600 px-4 py-2 rounded-xl font-bold text-sm hover:bg-red-100 transition"
                        >
                            خروج
                        </button>
                    </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-dark/5 border-r-4 border-r-brand-cyan">
                        <h3 className="text-brand-muted text-sm font-bold mb-2">کل پیام‌ها</h3>
                        <p className="text-3xl font-black text-brand-dark">{messages.length}</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-dark/5 border-r-4 border-r-brand-gold">
                        <h3 className="text-brand-muted text-sm font-bold mb-2">خوانده‌نشده</h3>
                        <p className="text-3xl font-black text-brand-dark">{unreadCount}</p>
                    </div>
                </div>

                {/* Messages table */}
                <div className="bg-white rounded-2xl shadow-sm border border-brand-dark/5 overflow-hidden">
                    <div className="p-6 border-b border-brand-dark/5">
                        <h2 className="text-xl font-bold text-brand-dark">صندوق پیام‌ها</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-right">
                            <thead className="bg-brand-soft/80 text-brand-muted text-sm">
                            <tr>
                                <th className="px-6 py-4 font-bold">نام</th>
                                <th className="px-6 py-4 font-bold">ایمیل</th>
                                <th className="px-6 py-4 font-bold">موضوع</th>
                                <th className="px-6 py-4 font-bold">متن پیام</th>
                                <th className="px-6 py-4 font-bold">وضعیت</th>
                                <th className="px-6 py-4 font-bold">عملیات</th>
                            </tr>
                            </thead>
                            <tbody className="divide-y divide-brand-dark/5">
                            {messages.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="text-center py-12 text-brand-muted font-medium">
                                        هیچ پیامی وجود ندارد.
                                    </td>
                                </tr>
                            ) : (
                                messages.map((msg) => (
                                    <tr key={msg.id} className="hover:bg-brand-soft/40 transition">
                                        <td className="px-6 py-4 font-bold text-brand-dark">{msg.name}</td>
                                        <td className="px-6 py-4 text-brand-muted text-left text-sm" dir="ltr">
                                            {msg.email}
                                        </td>
                                        <td className="px-6 py-4 text-brand-muted text-sm">{msg.subject}</td>
                                        <td className="px-6 py-4 text-brand-muted text-sm max-w-xs truncate">
                                            {msg.message}
                                        </td>
                                        <td className="px-6 py-4">
                        <span
                            className={`px-3 py-1 rounded-full text-xs font-bold ${
                                msg.status === 'unread'
                                    ? 'bg-brand-gold/25 text-brand-dark'
                                    : 'bg-emerald-100 text-emerald-700'
                            }`}
                        >
                          {msg.status === 'unread' ? 'خوانده نشده' : 'خوانده شده'}
                        </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {msg.status === 'unread' && (
                                                <button
                                                    onClick={() => markAsRead(msg.id)}
                                                    className="text-brand-cyan hover:text-brand-dark font-bold text-sm transition"
                                                >
                                                    علامت‌گذاری
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}

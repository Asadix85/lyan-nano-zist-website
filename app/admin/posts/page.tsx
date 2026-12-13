'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createBrowserClient } from '@/lib/supabase/client';
import { authFetch } from '@/lib/auth-fetch';
import type { Post } from '@/lib/types';

function slugify(text: string) {
    return text
            .trim()
            .toLowerCase()
            .replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g, '')
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '')
        || `post-${Date.now()}`;
}

export default function AdminPosts() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();
    const supabase = createBrowserClient();
    const [newPost, setNewPost] = useState({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        cover_image: '',
        published: true,
    });
    const [slugManual, setSlugManual] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const fetchPosts = useCallback(async () => {
        const res = await authFetch('/api/admin/posts');
        if (res.status === 401) {
            router.push('/login');
            return;
        }
        const json = (await res.json().catch(() => ({}))) as {
            ok?: boolean;
            data?: Post[];
        };
        if (json.ok && Array.isArray(json.data)) {
            setPosts(json.data);
        }
        setIsLoading(false);
    }, [router]);

    useEffect(() => {
        const checkUser = async () => {
            const {
                data: { session },
            } = await supabase.auth.getSession();
            if (!session) router.push('/login');
            else {
                fetchPosts();
            }
        };
        checkUser();
    }, [router, fetchPosts, supabase.auth]);

    const handleTitleChange = (title: string) => {
        setNewPost((prev) => ({
            ...prev,
            title,
            slug: slugManual ? prev.slug : slugify(title) || prev.slug,
        }));
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isSubmitting) return;
        setIsSubmitting(true);
        setErrorMsg('');
        setSuccessMsg('');

        const payload = {
            title: newPost.title.trim(),
            slug: newPost.slug.trim() || slugify(newPost.title),
            excerpt: newPost.excerpt.trim(),
            content: newPost.content.trim(),
            cover_image: newPost.cover_image.trim() || null,
            published: newPost.published,
        };

        const res = await authFetch('/api/admin/posts', {
            method: 'POST',
            body: JSON.stringify(payload),
        });
        const json = (await res.json().catch(() => ({}))) as {
            ok?: boolean;
            error?: string;
        };

        if (res.ok && json.ok) {
            setNewPost({
                title: '',
                slug: '',
                excerpt: '',
                content: '',
                cover_image: '',
                published: true,
            });
            setSlugManual(false);
            setSuccessMsg('مقاله با موفقیت منتشر شد.');
            fetchPosts();
            setTimeout(() => setSuccessMsg(''), 4000);
        } else {
            setErrorMsg(
                json.error === 'Slug already exists'
                    ? 'نامک (slug) تکراری است.'
                    : 'خطا در ذخیره مقاله. احتمالاً نامک (slug) تکراری است یا فیلدی ناقص است.'
            );
        }
        setIsSubmitting(false);
    };

    const handleDelete = async (id: number | string) => {
        if (!confirm('آیا از حذف این مقاله مطمئن هستید؟')) return;
        const res = await authFetch(`/api/admin/posts?id=${id}`, { method: 'DELETE' });
        if (res.status === 401) {
            router.push('/login');
            return;
        }
        if (res.ok) {
            fetchPosts();
        } else {
            setErrorMsg('حذف مقاله ناموفق بود. دوباره تلاش کنید.');
        }
    };

    const togglePublished = async (id: number | string, current: boolean) => {
        const res = await authFetch('/api/admin/posts', {
            method: 'PATCH',
            body: JSON.stringify({ id, published: !current }),
        });
        if (res.ok) fetchPosts();
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-brand-soft">
                <div className="text-brand-dark font-bold text-xl animate-pulse">در حال بارگذاری...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-brand-soft/60">
            <div className="container mx-auto px-6 py-10 max-w-6xl">

                {/* Header */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 bg-white p-6 rounded-2xl shadow-sm border border-brand-dark/5">
                    <div>
                        <h1 className="text-2xl font-black text-brand-dark">مدیریت مقالات</h1>
                        <p className="text-sm text-brand-muted font-medium mt-1">
                            {posts.length} مقاله ثبت‌شده
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Link
                            href="/admin"
                            className="bg-brand-dark/5 text-brand-dark px-4 py-2 rounded-xl font-bold text-sm hover:bg-brand-dark/10 transition"
                        >
                            بازگشت به پیام‌ها
                        </Link>
                        <Link
                            href="/blog"
                            target="_blank"
                            className="bg-brand-cyan/10 text-brand-cyan px-4 py-2 rounded-xl font-bold text-sm hover:bg-brand-cyan hover:text-white transition"
                        >
                            مشاهده وبلاگ
                        </Link>
                    </div>
                </div>

                <div className="grid lg:grid-cols-5 gap-6">
                    {/* Create form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-brand-dark/5 sticky top-24">
                            <h2 className="text-lg font-bold text-brand-dark mb-1">ایجاد مقاله جدید</h2>
                            <p className="text-xs text-brand-muted mb-5 font-medium">
                                فیلدهای ستاره‌دار الزامی هستند.
                            </p>

                            {successMsg && (
                                <div className="mb-4 p-3 rounded-xl bg-emerald-50 text-emerald-700 text-sm font-bold border border-emerald-200">
                                    {successMsg}
                                </div>
                            )}
                            {errorMsg && (
                                <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm font-bold border border-red-100">
                                    {errorMsg}
                                </div>
                            )}

                            <form onSubmit={handleCreate} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-brand-dark mb-1.5">
                                        عنوان مقاله *
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="مثلاً: نقش باکتریوفاژ در ایمنی غذایی"
                                        value={newPost.title}
                                        onChange={(e) => handleTitleChange(e.target.value)}
                                        className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-brand-soft/40 outline-none focus:ring-2 focus:ring-brand-cyan font-medium text-sm"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-brand-dark mb-1.5">
                                        نامک (Slug) *
                                    </label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="phage-food-safety"
                                        value={newPost.slug}
                                        onChange={(e) => {
                                            setSlugManual(true);
                                            setNewPost({ ...newPost, slug: e.target.value });
                                        }}
                                        className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-brand-soft/40 outline-none focus:ring-2 focus:ring-brand-cyan font-medium text-sm text-left"
                                        dir="ltr"
                                    />
                                    <p className="text-[11px] text-brand-muted mt-1.5 font-medium">
                                        آدرس مقاله: /blog/{newPost.slug || '...'}
                                    </p>
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-brand-dark mb-1.5">
                                        خلاصه (Excerpt) *
                                    </label>
                                    <textarea
                                        required
                                        placeholder="یک یا دو جمله کوتاه برای نمایش در لیست مقالات"
                                        value={newPost.excerpt}
                                        onChange={(e) => setNewPost({ ...newPost, excerpt: e.target.value })}
                                        rows={2}
                                        className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-brand-soft/40 outline-none focus:ring-2 focus:ring-brand-cyan font-medium text-sm resize-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-brand-dark mb-1.5">
                                        متن کامل مقاله *
                                    </label>
                                    <textarea
                                        required
                                        placeholder="متن اصلی مقاله را اینجا بنویسید. هر پاراگراف را با Enter جدا کنید."
                                        value={newPost.content}
                                        onChange={(e) => setNewPost({ ...newPost, content: e.target.value })}
                                        rows={8}
                                        className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-brand-soft/40 outline-none focus:ring-2 focus:ring-brand-cyan font-medium text-sm resize-y min-h-[140px]"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-brand-dark mb-1.5">
                                        آدرس تصویر کاور (اختیاری)
                                    </label>
                                    <input
                                        type="url"
                                        placeholder="https://example.com/image.jpg"
                                        value={newPost.cover_image}
                                        onChange={(e) => setNewPost({ ...newPost, cover_image: e.target.value })}
                                        className="w-full px-4 py-3 rounded-xl border border-brand-dark/10 bg-brand-soft/40 outline-none focus:ring-2 focus:ring-brand-cyan font-medium text-sm text-left"
                                        dir="ltr"
                                    />
                                    {newPost.cover_image && (
                                        <div className="mt-2 rounded-xl overflow-hidden border border-brand-dark/10 h-28 bg-brand-soft">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={newPost.cover_image}
                                                alt="پیش‌نمایش کاور"
                                                className="w-full h-full object-cover"
                                                loading="lazy"
                                                decoding="async"
                                                onError={(e) => {
                                                    (e.target as HTMLImageElement).style.display = 'none';
                                                }}
                                            />
                                        </div>
                                    )}
                                </div>

                                <label className="flex items-center gap-3 cursor-pointer select-none py-1">
                                    <input
                                        type="checkbox"
                                        checked={newPost.published}
                                        onChange={(e) => setNewPost({ ...newPost, published: e.target.checked })}
                                        className="w-4 h-4 rounded accent-brand-cyan"
                                    />
                                    <span className="text-sm font-bold text-brand-dark">انتشار فوری (Published)</span>
                                </label>

                                <button
                                    disabled={isSubmitting}
                                    type="submit"
                                    className="w-full bg-brand-cyan text-white font-bold py-3.5 rounded-xl hover:bg-brand-dark transition disabled:opacity-60 disabled:cursor-not-allowed shadow-md shadow-brand-cyan/20"
                                >
                                    {isSubmitting ? 'در حال ذخیره...' : 'ذخیره و انتشار مقاله'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Posts list */}
                    <div className="lg:col-span-3 space-y-3">
                        <h2 className="text-sm font-bold text-brand-muted mb-1 px-1">لیست مقالات</h2>
                        {posts.length === 0 ? (
                            <div className="bg-white p-10 rounded-2xl text-center text-brand-muted font-medium border border-brand-dark/5">
                                هنوز مقاله‌ای ثبت نشده است. از فرم سمت راست اولین مقاله را بسازید.
                            </div>
                        ) : (
                            posts.map((post) => (
                                <div
                                    key={post.id}
                                    className="bg-white p-5 rounded-2xl shadow-sm border border-brand-dark/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:border-brand-cyan/20 transition"
                                >
                                    <div className="min-w-0 flex-1">
                                        <h3 className="font-bold text-brand-dark truncate">{post.title}</h3>
                                        <p className="text-xs text-brand-muted mt-1 font-medium" dir="ltr">
                                            /blog/{post.slug}
                                        </p>
                                        {post.excerpt && (
                                            <p className="text-xs text-brand-muted mt-1.5 line-clamp-1">{post.excerpt}</p>
                                        )}
                                        <div className="flex flex-wrap items-center gap-2 mt-2.5">
                                            <button
                                                type="button"
                                                onClick={() => togglePublished(post.id, post.published)}
                                                className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition ${
                                                    post.published
                                                        ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                                                        : 'bg-brand-gold/25 text-brand-dark hover:bg-brand-gold/40'
                                                }`}
                                            >
                                                {post.published ? 'منتشر شده' : 'پیش‌نویس'}
                                            </button>
                                            <span className="text-[10px] text-brand-muted font-medium">
                        {post.created_at
                            ? new Date(post.created_at).toLocaleDateString('fa-IR')
                            : ''}
                      </span>
                                        </div>
                                    </div>
                                    <div className="flex gap-3 shrink-0">
                                        <a
                                            href={`/blog/${post.slug}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-brand-cyan text-sm font-bold hover:underline"
                                        >
                                            مشاهده
                                        </a>
                                        <button
                                            onClick={() => handleDelete(post.id)}
                                            className="text-red-500 text-sm font-bold hover:underline"
                                        >
                                            حذف
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

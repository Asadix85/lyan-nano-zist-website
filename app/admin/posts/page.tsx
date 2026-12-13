'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createBrowserClient } from '@/lib/supabase/client';
import { authFetch } from '@/lib/auth-fetch';
import type { Post } from '@/lib/types';
import AdminShell from '../AdminShell';
import { ConfirmDialog, Drawer, EmptyState, Pill, ToastStack, useToasts } from '../ui';
import { useSavedViews } from '../useSavedViews';

type Filter = 'all' | 'published' | 'draft';
type Sort = 'new' | 'old' | 'title';
type Form = { title: string; slug: string; excerpt: string; content: string; cover_image: string; published: boolean };
const EMPTY: Form = { title: '', slug: '', excerpt: '', content: '', cover_image: '', published: true };
const FILTERS: { id: Filter; label: string }[] = [{ id: 'all', label: 'همه' }, { id: 'published', label: 'منتشرشده' }, { id: 'draft', label: 'پیش‌نویس' }];
const SORTS: { id: Sort; label: string }[] = [{ id: 'new', label: 'جدیدترین' }, { id: 'old', label: 'قدیمی‌ترین' }, { id: 'title', label: 'عنوان' }];

function slugify(text: string) {
    return text.trim().toLowerCase()
        .replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g, '')
        .replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
}
const fmtDate = (d?: string) => (d ? new Date(d).toLocaleDateString('fa-IR') : '—');

export default function AdminPosts() {
    const router = useRouter();
    const supabase = useMemo(() => createBrowserClient(), []);
    const [rows, setRows] = useState<Post[]>([]);
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('');
    const [filter, setFilter] = useState<Filter>('all');
    const [sort, setSort] = useState<Sort>('new');
    const [selected, setSelected] = useState<Set<string>>(new Set());
    const [editing, setEditing] = useState<Post | null>(null);
    const [preview, setPreview] = useState<Post | null>(null);
    const [formOpen, setFormOpen] = useState(false);
    const [form, setForm] = useState<Form>(EMPTY);
    const [slugManual, setSlugManual] = useState(false);
    const [saving, setSaving] = useState(false);
    const [formErr, setFormErr] = useState('');
    const [pendingDelete, setPendingDelete] = useState<Post[] | null>(null);
    const [viewName, setViewName] = useState('');
    const dragFrom = useRef<number | null>(null);
    const { toasts, push, dismiss } = useToasts();
    const { views, add, remove, reorder } = useSavedViews('lyan-admin-post-views');

    const load = useCallback(async () => {
        const res = await authFetch('/api/admin/posts');
        if (res.status === 401) { router.push('/login'); return; }
        const json = (await res.json().catch(() => ({}))) as { ok?: boolean; data?: Post[] };
        if (json.ok && Array.isArray(json.data)) setRows(json.data);
        setLoading(false);
    }, [router]);

    useEffect(() => {
        let alive = true;
        (async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!alive) return;
            if (!session) { router.push('/login'); return; }
            setEmail(session.user.email ?? '');
            load();
        })();
        const { data: sub } = supabase.auth.onAuthStateChange((e) => { if (e === 'SIGNED_OUT') router.push('/login'); });
        return () => { alive = false; sub.subscription.unsubscribe(); };
    }, [router, load, supabase.auth]);

    const list = useMemo(() => {
        const q = query.trim().toLowerCase();
        const out = rows.filter((p) => {
            if (filter === 'published' && !p.published) return false;
            if (filter === 'draft' && p.published) return false;
            if (!q) return true;
            return [p.title, p.slug, p.excerpt].some((v) => (v ?? '').toLowerCase().includes(q));
        });
        out.sort((a, b) => {
            if (sort === 'title') return (a.title ?? '').localeCompare(b.title ?? '', 'fa');
            const da = a.created_at ? +new Date(a.created_at) : 0;
            const db = b.created_at ? +new Date(b.created_at) : 0;
            return sort === 'new' ? db - da : da - db;
        });
        return out;
    }, [rows, query, filter, sort]);

    const stats = useMemo(() => ({
        total: rows.length, published: rows.filter((p) => p.published).length, draft: rows.filter((p) => !p.published).length,
    }), [rows]);

    const openCreate = () => { setEditing(null); setForm(EMPTY); setSlugManual(false); setFormErr(''); setFormOpen(true); };
    const openEdit = (p: Post) => {
        setEditing(p);
        setForm({ title: p.title ?? '', slug: p.slug ?? '', excerpt: p.excerpt ?? '', content: p.content ?? '', cover_image: p.cover_image ?? '', published: Boolean(p.published) });
        setSlugManual(true); setFormErr(''); setFormOpen(true);
    };

    const save = async (e: React.FormEvent) => {
        e.preventDefault();
        const title = form.title.trim();
        const slug = form.slug.trim() || slugify(title) || `post-${Date.now()}`;
        if (title.length < 3) { setFormErr('عنوان باید حداقل ۳ نویسه باشد.'); return; }
        if (!form.content.trim()) { setFormErr('متن مقاله نمی‌تواند خالی باشد.'); return; }
        setSaving(true); setFormErr('');
        const payload = { ...form, title, slug, excerpt: form.excerpt.trim(), content: form.content.trim(), cover_image: form.cover_image.trim() || null };
        const res = editing
            ? await authFetch('/api/admin/posts', { method: 'PATCH', body: JSON.stringify({ id: editing.id, ...payload }) }).catch(() => null)
            : await authFetch('/api/admin/posts', { method: 'POST', body: JSON.stringify(payload) }).catch(() => null);
        const json = (await res?.json().catch(() => ({}))) as { ok?: boolean; error?: string };
        setSaving(false);
        if (!res || !res.ok || !json.ok) {
            setFormErr(json.error === 'Slug already exists' ? 'این نامک (slug) تکراری است.' : 'ذخیره ناموفق بود؛ نامک تکراری یا فیلد ناقص است.');
            return;
        }
        setFormOpen(false);
        push({ tone: 'ok', text: editing ? 'مقاله به‌روزرسانی شد.' : 'مقاله منتشر شد.' });
        load();
    };

    const setPublished = async (ids: (number | string)[], published: boolean) => {
        const keys = ids.map(String);
        const before = rows;
        setRows((p) => p.map((x) => (keys.includes(String(x.id)) ? { ...x, published } : x)));
        const results = await Promise.all(ids.map((id) => authFetch('/api/admin/posts', { method: 'PATCH', body: JSON.stringify({ id, published }) }).catch(() => null)));
        if (results.some((r) => !r || !r.ok)) { setRows(before); push({ tone: 'danger', text: 'تغییر وضعیت انتشار ناموفق بود.' }); return; }
        push({ tone: 'ok', text: published ? 'منتشر شد.' : 'به پیش‌نویس تبدیل شد.' });
    };

    const doDelete = async () => {
        const targets = pendingDelete ?? [];
        setPendingDelete(null);
        if (!targets.length) return;
        const keys = targets.map((p) => String(p.id));
        const before = rows;
        setRows((p) => p.filter((x) => !keys.includes(String(x.id))));
        setSelected(new Set()); setPreview(null);
        const results = await Promise.all(targets.map((p) => authFetch(`/api/admin/posts?id=${p.id}`, { method: 'DELETE' }).catch(() => null)));
        if (results.some((r) => !r || !r.ok)) { setRows(before); push({ tone: 'danger', text: 'حذف ناموفق بود؛ فهرست بازگردانده شد.' }); return; }
        push({
            tone: 'info', text: `${targets.length} مقاله حذف شد.`,
            action: {
                label: 'بازگردانی',
                run: async () => {
                    const restored = await Promise.all(targets.map((p) => authFetch('/api/admin/posts', {
                        method: 'POST',
                        body: JSON.stringify({ title: p.title, slug: `${p.slug}-r${Date.now().toString().slice(-4)}`, excerpt: p.excerpt, content: p.content, cover_image: p.cover_image, published: p.published }),
                    }).catch(() => null)));
                    if (restored.some((r) => !r || !r.ok)) push({ tone: 'danger', text: 'بازگردانی ناموفق بود.' });
                    else push({ tone: 'ok', text: 'مقالات بازگردانده شدند.' });
                    load();
                },
            },
        });
    };

    const toggleSel = (id: string) => setSelected((p) => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n; });
    const allShown = list.length > 0 && list.every((p) => selected.has(String(p.id)));
    const logout = async () => { await supabase.auth.signOut(); router.push('/login'); };
    const inputCls = 'w-full px-4 py-3 rounded-xl border-[1.5px] border-brand-dark/12 bg-white focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/10 outline-none text-sm font-semibold transition';

    if (loading) {
        return (
            <div className="min-h-screen pt-[72px] flex items-center justify-center bg-brand-paper">
                <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-full border-[3px] border-brand-cyan/25 border-t-brand-cyan animate-spin" />
                    <p className="text-brand-dark font-bold">در حال بارگذاری مقالات…</p>
                </div>
            </div>
        );
    }

    return (
        <AdminShell email={email} active="posts" onLogout={logout}>
            <header className="flex flex-wrap items-end justify-between gap-4 mb-7">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-black text-brand-dark">مدیریت مقالات</h1>
                    <p className="text-sm text-brand-muted font-medium mt-1">انتشار، ویرایش و بایگانی محتوای وبلاگ.</p>
                </div>
                <button type="button" onClick={openCreate} className="btn-shimmer text-brand-deep px-6 py-3.5 rounded-2xl font-black text-sm inline-flex items-center gap-2 hover:-translate-y-0.5 transition shadow-lg shadow-brand-gold/20">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.8} strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
                    مقاله جدید
                </button>
            </header>

            <div className="grid grid-cols-3 gap-4 mb-6">
                {[{ l: 'کل مقالات', v: stats.total, c: 'text-brand-dark', b: 'border-s-brand-cyan' },
                    { l: 'منتشرشده', v: stats.published, c: 'text-brand-ok', b: 'border-s-brand-ok' },
                    { l: 'پیش‌نویس', v: stats.draft, c: 'text-brand-gold', b: 'border-s-brand-gold' }].map((s) => (
                    <div key={s.l} className={`bg-white rounded-2xl p-5 border border-brand-dark/5 border-s-4 ${s.b} shadow-sm`}>
                        <div className="text-xs font-bold text-brand-muted mb-1.5">{s.l}</div>
                        <div className={`text-3xl font-black ${s.c}`}>{new Intl.NumberFormat('fa-IR').format(s.v)}</div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-[1.75rem] border border-brand-dark/8 shadow-sm overflow-hidden">
                <div className="p-4 sm:p-5 border-b border-brand-dark/8 space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative flex-1 min-w-[200px]">
                            <svg className="w-4 h-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-brand-muted pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
                            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جستجو در عنوان، نامک، خلاصه…" aria-label="جستجو"
                                   className="w-full ps-10 pe-4 py-2.5 rounded-xl border-[1.5px] border-brand-dark/12 bg-brand-paper focus:bg-white focus:border-brand-cyan focus:ring-4 focus:ring-brand-cyan/10 outline-none text-sm font-semibold transition" />
                        </div>
                        <div className="flex rounded-xl border-[1.5px] border-brand-dark/12 overflow-hidden">
                            {FILTERS.map((f) => (
                                <button key={f.id} type="button" onClick={() => setFilter(f.id)} aria-pressed={filter === f.id}
                                        className={`px-3.5 py-2.5 text-xs font-extrabold transition ${filter === f.id ? 'bg-brand-dark text-brand-gold' : 'bg-white text-brand-muted hover:bg-brand-soft'}`}>{f.label}</button>
                            ))}
                        </div>
                        <div className="flex rounded-xl border-[1.5px] border-brand-dark/12 overflow-hidden">
                            {SORTS.map((s) => (
                                <button key={s.id} type="button" onClick={() => setSort(s.id)} aria-pressed={sort === s.id}
                                        className={`px-3.5 py-2.5 text-xs font-extrabold transition ${sort === s.id ? 'bg-brand-cyan text-white' : 'bg-white text-brand-muted hover:bg-brand-soft'}`}>{s.label}</button>
                            ))}
                        </div>
                        <button type="button" onClick={load} aria-label="تازه‌سازی" className="p-2.5 rounded-xl border-[1.5px] border-brand-dark/12 text-brand-muted hover:border-brand-cyan hover:text-brand-cyan transition">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>
                        </button>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        {views.map((v, i) => (
                            <div key={v.id} draggable onDragStart={() => { dragFrom.current = i; }} onDragOver={(e) => e.preventDefault()}
                                 onDrop={() => { if (dragFrom.current !== null && dragFrom.current !== i) reorder(dragFrom.current, i); dragFrom.current = null; }}
                                 className="flex items-center gap-1.5 bg-brand-soft/70 border border-brand-cyan/15 rounded-full ps-3 pe-1.5 py-1 cursor-grab active:cursor-grabbing">
                                <button type="button" onClick={() => { setQuery(v.query); setFilter(v.filter as Filter); setSort(v.sort as Sort); }} className="text-[11px] font-extrabold text-brand-dark hover:text-brand-cyan transition">{v.name}</button>
                                <button type="button" onClick={() => remove(v.id)} aria-label={`حذف نمای ${v.name}`} className="w-4 h-4 rounded-full bg-brand-dark/10 hover:bg-brand-danger hover:text-white text-brand-muted flex items-center justify-center transition">
                                    <svg className="w-2.5 h-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3.5} strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                                </button>
                            </div>
                        ))}
                        <form onSubmit={(e) => { e.preventDefault(); if (!viewName.trim()) return; add({ name: viewName.trim(), query, filter, sort }); setViewName(''); push({ tone: 'ok', text: 'نما ذخیره شد.' }); }} className="flex items-center gap-1.5">
                            <input value={viewName} onChange={(e) => setViewName(e.target.value)} placeholder="نام نمای جدید…" aria-label="نام نما"
                                   className="w-32 px-3 py-1.5 rounded-full border-[1.5px] border-dashed border-brand-dark/20 bg-transparent text-[11px] font-bold outline-none focus:border-brand-cyan transition" />
                            <button type="submit" className="text-[11px] font-extrabold text-brand-cyan hover:text-brand-dark transition px-2">+ ذخیره نما</button>
                        </form>
                    </div>
                </div>

                {selected.size > 0 && (
                    <div className="flex flex-wrap items-center gap-2.5 px-5 py-3 bg-brand-dark text-white">
                        <span className="text-xs font-extrabold text-brand-gold">{new Intl.NumberFormat('fa-IR').format(selected.size)} مقاله انتخاب شده</span>
                        <button type="button" onClick={() => { setPublished([...selected], true); setSelected(new Set()); }} className="text-xs font-bold bg-white/10 hover:bg-brand-ok px-3 py-1.5 rounded-lg transition">انتشار</button>
                        <button type="button" onClick={() => { setPublished([...selected], false); setSelected(new Set()); }} className="text-xs font-bold bg-white/10 hover:bg-brand-gold hover:text-brand-deep px-3 py-1.5 rounded-lg transition">پیش‌نویس</button>
                        <button type="button" onClick={() => setPendingDelete(rows.filter((p) => selected.has(String(p.id))))} className="text-xs font-bold bg-brand-danger/25 hover:bg-brand-danger px-3 py-1.5 rounded-lg transition">حذف</button>
                        <button type="button" onClick={() => setSelected(new Set())} className="ms-auto text-xs font-bold text-white/60 hover:text-white transition">لغو انتخاب</button>
                    </div>
                )}

                {list.length === 0 ? (
                    <EmptyState title="مقاله‌ای یافت نشد" text={rows.length ? 'فیلتر یا جستجوی فعلی نتیجه‌ای ندارد.' : 'با دکمهٔ «مقاله جدید» اولین محتوا را بسازید.'} />
                ) : (
                    <div className="divide-y divide-brand-dark/5">
                        <div className="hidden sm:flex items-center gap-3 px-5 py-3 bg-brand-soft/60">
                            <input type="checkbox" checked={allShown} aria-label="انتخاب همه"
                                   onChange={() => setSelected(allShown ? new Set() : new Set(list.map((p) => String(p.id))))}
                                   className="w-4 h-4 rounded accent-brand-cyan cursor-pointer" />
                            <span className="text-xs font-bold text-brand-muted">انتخاب همهٔ نتایج</span>
                        </div>
                        {list.map((p) => (
                            <div key={p.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-brand-soft/30 transition">
                                <input type="checkbox" checked={selected.has(String(p.id))} onChange={() => toggleSel(String(p.id))} aria-label={`انتخاب ${p.title}`} className="w-4 h-4 rounded accent-brand-cyan cursor-pointer shrink-0" />
                                <div className="relative w-full sm:w-24 h-28 sm:h-16 rounded-xl overflow-hidden bg-brand-deep shrink-0">
                                    {p.cover_image ? (
                                        // eslint-disable-next-line @next/next/no-img-element
                                        <img src={p.cover_image} alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-brand-glow/40">
                                            <svg className="w-7 h-7" viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth={6}><polygon points="60,20 84,34 84,62 60,76 36,62 36,34" /><path d="M60 76v20" /></svg>
                                        </div>
                                    )}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <button type="button" onClick={() => setPreview(p)} className="text-start w-full">
                                        <h3 className="font-bold text-brand-dark truncate hover:text-brand-cyan transition">{p.title}</h3>
                                    </button>
                                    <p className="text-[11px] text-brand-muted mt-0.5 truncate" dir="ltr">/blog/{p.slug}</p>
                                    <div className="flex flex-wrap items-center gap-2 mt-2">
                                        <button type="button" onClick={() => setPublished([p.id], !p.published)}>
                                            <Pill tone={p.published ? 'ok' : 'warn'}>{p.published ? 'منتشر شده' : 'پیش‌نویس'}</Pill>
                                        </button>
                                        <span className="text-[10px] text-brand-muted font-medium">{fmtDate(p.created_at)}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 shrink-0">
                                    <button type="button" onClick={() => setPreview(p)} className="text-xs font-bold text-brand-muted hover:text-brand-dark transition">پیش‌نمایش</button>
                                    <button type="button" onClick={() => openEdit(p)} className="text-xs font-bold text-brand-cyan hover:text-brand-dark transition">ویرایش</button>
                                    <Link href={`/blog/${p.slug}`} target="_blank" className="text-xs font-bold text-brand-muted hover:text-brand-dark transition">مشاهده</Link>
                                    <button type="button" onClick={() => setPendingDelete([p])} className="text-xs font-bold text-brand-danger/80 hover:text-brand-danger transition">حذف</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* FORM DRAWER */}
            <Drawer open={formOpen} onClose={() => setFormOpen(false)} title={editing ? 'ویرایش مقاله' : 'مقالهٔ جدید'} subtitle={form.slug ? `/blog/${form.slug}` : undefined}
                    footer={
                        <>
                            <button type="submit" form="post-form" disabled={saving} className="flex-1 btn-shimmer text-brand-deep py-3 rounded-xl font-black text-sm disabled:opacity-60 transition">
                                {saving ? 'در حال ذخیره…' : editing ? 'ذخیرهٔ تغییرات' : 'انتشار مقاله'}
                            </button>
                            <button type="button" onClick={() => setFormOpen(false)} className="px-5 py-3 rounded-xl border-[1.5px] border-brand-dark/15 font-extrabold text-sm text-brand-dark hover:border-brand-cyan transition">انصراف</button>
                        </>
                    }>
                <form id="post-form" onSubmit={save} className="space-y-4">
                    {formErr && <p role="alert" className="text-xs font-bold text-brand-danger bg-brand-danger/10 border border-brand-danger/20 rounded-xl px-4 py-2.5">{formErr}</p>}
                    <div>
                        <label htmlFor="pf-title" className="block text-xs font-extrabold text-brand-dark mb-1.5">عنوان *</label>
                        <input id="pf-title" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value, slug: slugManual ? f.slug : slugify(e.target.value) || f.slug }))} className={inputCls} placeholder="نقش باکتریوفاژ در ایمنی غذایی" />
                    </div>
                    <div>
                        <label htmlFor="pf-slug" className="block text-xs font-extrabold text-brand-dark mb-1.5">نامک (Slug) *</label>
                        <input id="pf-slug" dir="ltr" value={form.slug} onChange={(e) => { setSlugManual(true); setForm((f) => ({ ...f, slug: e.target.value })); }} className={`${inputCls} text-left`} placeholder="phage-food-safety" />
                    </div>
                    <div>
                        <label htmlFor="pf-excerpt" className="block text-xs font-extrabold text-brand-dark mb-1.5">خلاصه</label>
                        <textarea id="pf-excerpt" rows={2} value={form.excerpt} onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))} className={`${inputCls} resize-none`} placeholder="یک یا دو جمله برای فهرست مقالات" />
                    </div>
                    <div>
                        <label htmlFor="pf-content" className="block text-xs font-extrabold text-brand-dark mb-1.5">متن کامل *</label>
                        <textarea id="pf-content" rows={9} value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} className={`${inputCls} resize-y min-h-40 leading-loose`} placeholder="هر پاراگراف را با Enter جدا کنید." />
                        <p className="text-[11px] text-brand-muted font-medium mt-1.5">{new Intl.NumberFormat('fa-IR').format(form.content.split(/\s+/).filter(Boolean).length)} واژه</p>
                    </div>
                    <div>
                        <label htmlFor="pf-cover" className="block text-xs font-extrabold text-brand-dark mb-1.5">آدرس تصویر کاور</label>
                        <input id="pf-cover" type="url" dir="ltr" value={form.cover_image} onChange={(e) => setForm((f) => ({ ...f, cover_image: e.target.value }))} className={`${inputCls} text-left`} placeholder="https://…" />
                        {form.cover_image && (
                            <div className="mt-2.5 h-32 rounded-xl overflow-hidden border border-brand-dark/10 bg-brand-soft">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={form.cover_image} alt="پیش‌نمایش کاور" className="w-full h-full object-cover" loading="lazy" decoding="async"
                                     onError={(e) => { (e.currentTarget as HTMLImageElement).style.opacity = '0'; }} />
                            </div>
                        )}
                    </div>
                    <button type="button" onClick={() => setForm((f) => ({ ...f, published: !f.published }))} aria-pressed={form.published}
                            className={`flex items-center justify-between gap-3 w-full px-4 py-3 rounded-xl border-[1.5px] text-sm font-bold transition ${form.published ? 'border-brand-ok bg-brand-ok/8 text-brand-dark' : 'border-brand-dark/15 bg-white text-brand-muted'}`}>
                        انتشار فوری
                        <span className={`w-9 h-5 rounded-full relative transition ${form.published ? 'bg-brand-ok' : 'bg-brand-dark/20'}`}>
              <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${form.published ? 'start-4' : 'start-0.5'}`} />
            </span>
                    </button>
                </form>
            </Drawer>

            {/* PREVIEW DRAWER */}
            <Drawer open={!!preview} onClose={() => setPreview(null)} title={preview?.title ?? ''} subtitle={preview ? `/blog/${preview.slug}` : undefined}
                    footer={preview ? (
                        <>
                            <button type="button" onClick={() => { openEdit(preview); setPreview(null); }} className="flex-1 bg-brand-cyan text-white py-3 rounded-xl font-extrabold text-sm hover:bg-brand-dark transition">ویرایش این مقاله</button>
                            <Link href={`/blog/${preview.slug}`} target="_blank" className="px-5 py-3 rounded-xl border-[1.5px] border-brand-dark/15 font-extrabold text-sm text-brand-dark hover:border-brand-cyan transition text-center">صفحهٔ عمومی</Link>
                        </>
                    ) : null}>
                {preview && (
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <Pill tone={preview.published ? 'ok' : 'warn'}>{preview.published ? 'منتشر شده' : 'پیش‌نویس'}</Pill>
                            <span className="text-xs text-brand-muted font-bold">{fmtDate(preview.created_at)}</span>
                        </div>
                        {preview.cover_image && (
                            <div className="h-44 rounded-2xl overflow-hidden bg-brand-deep">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={preview.cover_image} alt="" className="w-full h-full object-cover" loading="lazy" decoding="async" />
                            </div>
                        )}
                        {preview.excerpt && <p className="text-sm font-bold text-brand-dark border-s-4 border-brand-gold ps-4 leading-relaxed">{preview.excerpt}</p>}
                        <div className="bg-white rounded-2xl border border-brand-dark/8 p-5 text-sm text-brand-dark/80 font-medium leading-loose whitespace-pre-wrap">{preview.content}</div>
                    </div>
                )}
            </Drawer>

            <ConfirmDialog open={!!pendingDelete} title="حذف مقاله" text={`${pendingDelete?.length ?? 0} مقاله حذف می‌شود. بلافاصله پس از حذف می‌توانید آن را بازگردانید.`}
                           onConfirm={doDelete} onCancel={() => setPendingDelete(null)} />
            <ToastStack toasts={toasts} dismiss={dismiss} />
        </AdminShell>
    );
}
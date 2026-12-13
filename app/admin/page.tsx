'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@/lib/supabase/client';
import { authFetch } from '@/lib/auth-fetch';
import type { Message } from '@/lib/types';
import AdminShell from './AdminShell';
import { ConfirmDialog, Drawer, EmptyState, Pill, ToastStack, useToasts } from './ui';
import { useSavedViews } from './useSavedViews';

type Msg = Message & { created_at?: string };
type Filter = 'all' | 'unread' | 'read';
type Sort = 'new' | 'old' | 'name';
const FILTERS: { id: Filter; label: string }[] = [{ id: 'all', label: 'همه' }, { id: 'unread', label: 'خوانده‌نشده' }, { id: 'read', label: 'خوانده‌شده' }];
const SORTS: { id: Sort; label: string }[] = [{ id: 'new', label: 'جدیدترین' }, { id: 'old', label: 'قدیمی‌ترین' }, { id: 'name', label: 'نام' }];
const fmtDate = (d?: string) => (d ? new Date(d).toLocaleDateString('fa-IR') : '—');

export default function AdminDashboard() {
    const router = useRouter();
    const supabase = useMemo(() => createBrowserClient(), []);
    const [rows, setRows] = useState<Msg[]>([]);
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(true);
    const [query, setQuery] = useState('');
    const [filter, setFilter] = useState<Filter>('all');
    const [sort, setSort] = useState<Sort>('new');
    const [selected, setSelected] = useState<Set<string>>(new Set());
    const [openMsg, setOpenMsg] = useState<Msg | null>(null);
    const [pendingDelete, setPendingDelete] = useState<Msg[] | null>(null);
    const [viewName, setViewName] = useState('');
    const dragFrom = useRef<number | null>(null);
    const { toasts, push, dismiss } = useToasts();
    const { views, add, remove, reorder } = useSavedViews('lyan-admin-msg-views');

    const load = useCallback(async () => {
        const res = await authFetch('/api/admin/messages');
        if (res.status === 401) { router.push('/login'); return; }
        const json = (await res.json().catch(() => ({}))) as { ok?: boolean; data?: Msg[] };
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
        const out = rows.filter((m) => {
            if (filter !== 'all' && m.status !== filter) return false;
            if (!q) return true;
            return [m.name, m.email, m.subject, m.message].some((v) => (v ?? '').toLowerCase().includes(q));
        });
        out.sort((a, b) => {
            if (sort === 'name') return (a.name ?? '').localeCompare(b.name ?? '', 'fa');
            const da = a.created_at ? +new Date(a.created_at) : 0;
            const db = b.created_at ? +new Date(b.created_at) : 0;
            return sort === 'new' ? db - da : da - db;
        });
        return out;
    }, [rows, query, filter, sort]);

    const stats = useMemo(() => ({
        total: rows.length,
        unread: rows.filter((m) => m.status === 'unread').length,
        read: rows.filter((m) => m.status === 'read').length,
        today: rows.filter((m) => m.created_at && new Date(m.created_at).toDateString() === new Date().toDateString()).length,
    }), [rows]);

    const setStatus = async (ids: (number | string)[], status: 'read' | 'unread') => {
        const keys = ids.map(String);
        const before = rows;
        setRows((p) => p.map((m) => (keys.includes(String(m.id)) ? { ...m, status } : m)));
        const results = await Promise.all(ids.map((id) => authFetch('/api/admin/messages', { method: 'PATCH', body: JSON.stringify({ id, status }) }).catch(() => null)));
        if (results.some((r) => !r || !r.ok)) {
            setRows(before);
            push({ tone: 'danger', text: 'به‌روزرسانی وضعیت ناموفق بود.' });
            return;
        }
        push({ tone: 'ok', text: status === 'read' ? 'خوانده‌شده علامت خورد.' : 'به خوانده‌نشده برگشت.' });
    };

    const doDelete = async () => {
        const targets = pendingDelete ?? [];
        setPendingDelete(null);
        if (!targets.length) return;
        const keys = targets.map((m) => String(m.id));
        const before = rows;
        setRows((p) => p.filter((m) => !keys.includes(String(m.id))));
        setSelected(new Set());
        setOpenMsg(null);
        const results = await Promise.all(targets.map((m) => authFetch(`/api/admin/messages?id=${m.id}`, { method: 'DELETE' }).catch(() => null)));
        if (results.some((r) => !r || !r.ok)) {
            setRows(before);
            push({ tone: 'danger', text: 'حذف ناموفق بود؛ فهرست بازگردانده شد.' });
            return;
        }
        push({
            tone: 'info', text: `${targets.length} پیام حذف شد.`,
            action: {
                label: 'بازگردانی',
                run: async () => {
                    const restored = await Promise.all(targets.map((m) =>
                        authFetch('/api/admin/messages', { method: 'POST', body: JSON.stringify({ name: m.name, email: m.email, subject: m.subject, message: m.message, status: m.status }) }).catch(() => null)));
                    if (restored.some((r) => !r || !r.ok)) push({ tone: 'danger', text: 'بازگردانی ناموفق بود.' });
                    else push({ tone: 'ok', text: 'پیام‌ها بازگردانده شدند.' });
                    load();
                },
            },
        });
    };

    const copyEmail = async (v: string) => {
        try { await navigator.clipboard.writeText(v); } catch {
            const ta = document.createElement('textarea'); ta.value = v; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
        }
        push({ tone: 'ok', text: 'ایمیل کپی شد.' });
    };

    const toggleSel = (id: string) => setSelected((p) => { const n = new Set(p); if (n.has(id)) n.delete(id); else n.add(id); return n; });
    const allShown = list.length > 0 && list.every((m) => selected.has(String(m.id)));
    const logout = async () => { await supabase.auth.signOut(); router.push('/login'); };

    if (loading) {
        return (
            <div className="min-h-screen pt-[72px] flex items-center justify-center bg-brand-paper">
                <div className="text-center">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-full border-[3px] border-brand-cyan/25 border-t-brand-cyan animate-spin" />
                    <p className="text-brand-dark font-bold">در حال بررسی دسترسی…</p>
                </div>
            </div>
        );
    }

    return (
        <AdminShell email={email} active="messages" onLogout={logout}>
            <header className="mb-7">
                <h1 className="text-2xl sm:text-3xl font-black text-brand-dark">صندوق پیام‌ها</h1>
                <p className="text-sm text-brand-muted font-medium mt-1">پیام‌های فرم تماس و درخواست‌های مشاوره.</p>
            </header>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                {[
                    { l: 'کل پیام‌ها', v: stats.total, c: 'text-brand-dark', b: 'border-s-brand-cyan' },
                    { l: 'خوانده‌نشده', v: stats.unread, c: 'text-brand-gold', b: 'border-s-brand-gold' },
                    { l: 'خوانده‌شده', v: stats.read, c: 'text-brand-ok', b: 'border-s-brand-ok' },
                    { l: 'امروز', v: stats.today, c: 'text-brand-cyan', b: 'border-s-brand-info' },
                ].map((s) => (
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
                            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="جستجو در نام، ایمیل، موضوع…" aria-label="جستجو"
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
                        <button type="button" onClick={load} className="p-2.5 rounded-xl border-[1.5px] border-brand-dark/12 text-brand-muted hover:border-brand-cyan hover:text-brand-cyan transition" aria-label="تازه‌سازی">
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
                        <span className="text-xs font-extrabold text-brand-gold">{new Intl.NumberFormat('fa-IR').format(selected.size)} مورد انتخاب شده</span>
                        <button type="button" onClick={() => { setStatus([...selected], 'read'); setSelected(new Set()); }} className="text-xs font-bold bg-white/10 hover:bg-brand-ok px-3 py-1.5 rounded-lg transition">خوانده‌شده</button>
                        <button type="button" onClick={() => { setStatus([...selected], 'unread'); setSelected(new Set()); }} className="text-xs font-bold bg-white/10 hover:bg-brand-gold hover:text-brand-deep px-3 py-1.5 rounded-lg transition">خوانده‌نشده</button>
                        <button type="button" onClick={() => setPendingDelete(rows.filter((m) => selected.has(String(m.id))))} className="text-xs font-bold bg-brand-danger/25 hover:bg-brand-danger px-3 py-1.5 rounded-lg transition">حذف</button>
                        <button type="button" onClick={() => setSelected(new Set())} className="ms-auto text-xs font-bold text-white/60 hover:text-white transition">لغو انتخاب</button>
                    </div>
                )}

                {list.length === 0 ? (
                    <EmptyState title="پیامی یافت نشد" text={rows.length ? 'فیلتر یا جستجوی فعلی نتیجه‌ای ندارد.' : 'هنوز پیامی دریافت نشده است.'} />
                ) : (
                    <>
                        <div className="hidden lg:block overflow-x-auto pop-scroll">
                            <table className="w-full text-start">
                                <thead className="bg-brand-soft/60 text-brand-muted text-xs">
                                <tr>
                                    <th className="px-4 py-3 w-10">
                                        <input type="checkbox" checked={allShown} aria-label="انتخاب همه"
                                               onChange={() => setSelected(allShown ? new Set() : new Set(list.map((m) => String(m.id))))}
                                               className="w-4 h-4 rounded accent-brand-cyan cursor-pointer" />
                                    </th>
                                    <th className="px-4 py-3 font-bold text-start">فرستنده</th>
                                    <th className="px-4 py-3 font-bold text-start">موضوع</th>
                                    <th className="px-4 py-3 font-bold text-start">تاریخ</th>
                                    <th className="px-4 py-3 font-bold text-start">وضعیت</th>
                                    <th className="px-4 py-3 font-bold text-start">عملیات</th>
                                </tr>
                                </thead>
                                <tbody className="divide-y divide-brand-dark/5">
                                {list.map((m) => (
                                    <tr key={m.id} className={`hover:bg-brand-soft/40 transition ${m.status === 'unread' ? 'bg-brand-gold/5' : ''}`}>
                                        <td className="px-4 py-3.5">
                                            <input type="checkbox" checked={selected.has(String(m.id))} onChange={() => toggleSel(String(m.id))} aria-label={`انتخاب ${m.name}`} className="w-4 h-4 rounded accent-brand-cyan cursor-pointer" />
                                        </td>
                                        <td className="px-4 py-3.5">
                                            <button type="button" onClick={() => { setOpenMsg(m); if (m.status === 'unread') setStatus([m.id], 'read'); }} className="text-start">
                                                <div className="font-bold text-brand-dark text-sm hover:text-brand-cyan transition">{m.name}</div>
                                                <div className="text-[11px] text-brand-muted" dir="ltr">{m.email}</div>
                                            </button>
                                        </td>
                                        <td className="px-4 py-3.5 text-sm text-brand-dark/80 font-medium max-w-[220px] truncate">{m.subject || '—'}</td>
                                        <td className="px-4 py-3.5 text-xs text-brand-muted font-medium whitespace-nowrap">{fmtDate(m.created_at)}</td>
                                        <td className="px-4 py-3.5"><Pill tone={m.status === 'unread' ? 'warn' : 'ok'}>{m.status === 'unread' ? 'خوانده‌نشده' : 'خوانده‌شده'}</Pill></td>
                                        <td className="px-4 py-3.5">
                                            <div className="flex items-center gap-2">
                                                <button type="button" onClick={() => setOpenMsg(m)} className="text-brand-cyan hover:text-brand-dark font-bold text-xs transition">مشاهده</button>
                                                <button type="button" onClick={() => setStatus([m.id], m.status === 'unread' ? 'read' : 'unread')} className="text-brand-muted hover:text-brand-dark font-bold text-xs transition">{m.status === 'unread' ? 'خواندم' : 'نخوانده'}</button>
                                                <button type="button" onClick={() => setPendingDelete([m])} className="text-brand-danger/80 hover:text-brand-danger font-bold text-xs transition">حذف</button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="lg:hidden divide-y divide-brand-dark/5">
                            {list.map((m) => (
                                <div key={m.id} className={`p-4 ${m.status === 'unread' ? 'bg-brand-gold/5' : ''}`}>
                                    <div className="flex items-start gap-3">
                                        <input type="checkbox" checked={selected.has(String(m.id))} onChange={() => toggleSel(String(m.id))} aria-label={`انتخاب ${m.name}`} className="w-4 h-4 mt-1 rounded accent-brand-cyan" />
                                        <button type="button" onClick={() => setOpenMsg(m)} className="min-w-0 flex-1 text-start">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="font-bold text-brand-dark text-sm truncate">{m.name}</span>
                                                <Pill tone={m.status === 'unread' ? 'warn' : 'ok'}>{m.status === 'unread' ? 'جدید' : 'خوانده'}</Pill>
                                            </div>
                                            <div className="text-xs text-brand-muted truncate mb-1">{m.subject || '—'}</div>
                                            <div className="text-[11px] text-brand-muted/70 line-clamp-2">{m.message}</div>
                                        </button>
                                    </div>
                                    <div className="flex gap-3 mt-3 ps-7">
                                        <button type="button" onClick={() => setStatus([m.id], m.status === 'unread' ? 'read' : 'unread')} className="text-xs font-bold text-brand-cyan">{m.status === 'unread' ? 'خواندم' : 'نخوانده'}</button>
                                        <button type="button" onClick={() => setPendingDelete([m])} className="text-xs font-bold text-brand-danger">حذف</button>
                                        <span className="ms-auto text-[11px] text-brand-muted">{fmtDate(m.created_at)}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>

            <Drawer open={!!openMsg} onClose={() => setOpenMsg(null)} title={openMsg?.name ?? ''} subtitle={openMsg?.email}
                    footer={openMsg ? (
                        <>
                            <a href={`mailto:${openMsg.email}?subject=${encodeURIComponent('Re: ' + (openMsg.subject || 'پیام شما'))}`}
                               className="flex-1 text-center bg-brand-cyan text-white py-3 rounded-xl font-extrabold text-sm hover:bg-brand-dark transition">پاسخ با ایمیل</a>
                            <button type="button" onClick={() => copyEmail(openMsg.email)} className="px-5 py-3 rounded-xl border-[1.5px] border-brand-dark/15 font-extrabold text-sm text-brand-dark hover:border-brand-cyan hover:text-brand-cyan transition">کپی ایمیل</button>
                            <button type="button" onClick={() => setPendingDelete([openMsg])} className="px-5 py-3 rounded-xl bg-brand-danger/10 text-brand-danger font-extrabold text-sm hover:bg-brand-danger hover:text-white transition">حذف</button>
                        </>
                    ) : null}>
                {openMsg && (
                    <div className="space-y-5">
                        <div className="flex flex-wrap items-center gap-2.5">
                            <Pill tone={openMsg.status === 'unread' ? 'warn' : 'ok'}>{openMsg.status === 'unread' ? 'خوانده‌نشده' : 'خوانده‌شده'}</Pill>
                            <span className="text-xs text-brand-muted font-bold">{fmtDate(openMsg.created_at)}</span>
                        </div>
                        <div>
                            <div className="text-[11px] font-black text-brand-cyan uppercase tracking-wider mb-1.5">موضوع</div>
                            <p className="font-bold text-brand-dark">{openMsg.subject || '—'}</p>
                        </div>
                        <div>
                            <div className="text-[11px] font-black text-brand-cyan uppercase tracking-wider mb-1.5">متن پیام</div>
                            <div className="bg-white rounded-2xl border border-brand-dark/8 p-5 text-sm text-brand-dark/80 font-medium leading-loose whitespace-pre-wrap">{openMsg.message}</div>
                        </div>
                    </div>
                )}
            </Drawer>

            <ConfirmDialog open={!!pendingDelete} title="حذف پیام" text={`${pendingDelete?.length ?? 0} پیام حذف می‌شود. بلافاصله پس از حذف می‌توانید آن را بازگردانید.`}
                           onConfirm={doDelete} onCancel={() => setPendingDelete(null)} />
            <ToastStack toasts={toasts} dismiss={dismiss} />
        </AdminShell>
    );
}
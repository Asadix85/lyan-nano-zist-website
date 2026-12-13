'use client';
import { useCallback, useEffect, useState } from 'react';

export type SavedView = { id: string; name: string; query: string; filter: string; sort: string };

export function useSavedViews(key: string) {
    const [views, setViews] = useState<SavedView[]>([]);
    useEffect(() => {
        try { const raw = localStorage.getItem(key); if (raw) setViews(JSON.parse(raw) as SavedView[]); } catch {}
    }, [key]);
    const persist = useCallback((next: SavedView[]) => {
        setViews(next);
        try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
    }, [key]);
    const add = useCallback((v: Omit<SavedView, 'id'>) => persist([...views, { ...v, id: `v${Date.now()}` }]), [views, persist]);
    const remove = useCallback((id: string) => persist(views.filter((v) => v.id !== id)), [views, persist]);
    const reorder = useCallback((from: number, to: number) => {
        const next = [...views];
        const [moved] = next.splice(from, 1);
        next.splice(to, 0, moved);
        persist(next);
    }, [views, persist]);
    return { views, add, remove, reorder };
}
'use client';
import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';

const ParticleField = dynamic(() => import('./ParticleField'), { ssr: false });

export default function DeferredParticles() {
    const [ready, setReady] = useState(false);
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const w = window as Window & { requestIdleCallback?: (cb: () => void) => number; cancelIdleCallback?: (id: number) => void };
        const schedule = w.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 250));
        const cancel = w.cancelIdleCallback ?? ((id: number) => window.clearTimeout(id));
        const id = schedule(() => setReady(true));
        return () => cancel(id);
    }, []);
    return ready ? <ParticleField /> : null;
}
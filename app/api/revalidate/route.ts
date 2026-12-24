import { revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    const secret = req.headers.get('x-revalidate-secret');
    if (!process.env.REVALIDATE_SECRET || secret !== process.env.REVALIDATE_SECRET) {
        return NextResponse.json({ ok: false }, { status: 401 });
    }
    revalidateTag('posts', 'max');
    return NextResponse.json({ ok: true, revalidated: true });
}
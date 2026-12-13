import { requireAdmin, unauthorized } from '@/lib/adminAuth';

export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth) return unauthorized();
  const { data, error } = await auth.db.from('posts').select('*').order('created_at', { ascending: false }).limit(500);
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, data: data ?? [] });
}

export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth) return unauthorized();
  const b = await req.json().catch(() => ({}));
  if (!b.title || !b.slug) return Response.json({ ok: false, error: 'missing fields' }, { status: 400 });
  const { data, error } = await auth.db.from('posts').insert({
    title: String(b.title).slice(0, 200), slug: String(b.slug).slice(0, 200),
    excerpt: String(b.excerpt ?? '').slice(0, 500), content: String(b.content ?? ''),
    cover_image: b.cover_image || null, published: Boolean(b.published),
  }).select().single();
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, data });
}

export async function PATCH(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth) return unauthorized();
  const b = await req.json().catch(() => ({}));
  if (b.id == null) return Response.json({ ok: false, error: 'missing id' }, { status: 400 });
  const patch: Record<string, unknown> = {};
  for (const k of ['title', 'slug', 'excerpt', 'content'] as const) if (typeof b[k] === 'string') patch[k] = b[k];
  if ('cover_image' in b) patch.cover_image = b.cover_image || null;
  if ('published' in b) patch.published = Boolean(b.published);
  if (!Object.keys(patch).length) return Response.json({ ok: false, error: 'nothing to update' }, { status: 400 });
  const { error } = await auth.db.from('posts').update(patch).eq('id', b.id);
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth) return unauthorized();
  const id = new URL(req.url).searchParams.get('id');
  if (!id) return Response.json({ ok: false, error: 'missing id' }, { status: 400 });
  const { error } = await auth.db.from('posts').delete().eq('id', id);
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
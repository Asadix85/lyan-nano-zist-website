import { requireAdmin, unauthorized } from '@/lib/adminAuth';

export async function GET(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth) return unauthorized();
  const { data, error } = await auth.db.from('messages').select('*').order('created_at', { ascending: false }).limit(500);
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, data: data ?? [] });
}

export async function PATCH(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth) return unauthorized();
  const b = await req.json().catch(() => ({}));
  const ids: (number | string)[] = Array.isArray(b.ids) ? b.ids : b.id != null ? [b.id] : [];
  const status = b.status === 'unread' ? 'unread' : 'read';
  if (!ids.length) return Response.json({ ok: false, error: 'missing id' }, { status: 400 });
  const { error } = await auth.db.from('messages').update({ status }).in('id', ids);
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}

export async function POST(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth) return unauthorized();
  const b = await req.json().catch(() => ({}));
  if (!b.name || !b.email) return Response.json({ ok: false, error: 'missing fields' }, { status: 400 });
  const { data, error } = await auth.db.from('messages').insert({
    name: String(b.name).slice(0, 120), email: String(b.email).slice(0, 254),
    subject: String(b.subject ?? '').slice(0, 200), message: String(b.message ?? '').slice(0, 3000),
    status: b.status === 'unread' ? 'unread' : 'read',
  }).select().single();
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, data });
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin(req);
  if (!auth) return unauthorized();
  const id = new URL(req.url).searchParams.get('id');
  if (!id) return Response.json({ ok: false, error: 'missing id' }, { status: 400 });
  const { error } = await auth.db.from('messages').delete().eq('id', id);
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
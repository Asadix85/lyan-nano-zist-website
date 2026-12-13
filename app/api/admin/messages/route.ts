import { getAuthFromRequest } from '@/lib/supabase/server';
import { jsonError, jsonOk, mapDbError } from '@/lib/api-response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/** GET — list messages (authenticated only) */
export async function GET(request: Request) {
  const auth = await getAuthFromRequest(request);
  if (!auth) {
    return jsonError('Unauthorized', 401);
  }

  const { data, error } = await auth.client
    .from('messages')
    .select('id, name, email, subject, message, status, created_at')
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) {
    console.error('[admin/messages] list failed', error.code ?? error.message);
    return jsonError(mapDbError(error.code, 'Failed to load messages'), 500);
  }

  return jsonOk({ data: data ?? [] });
}

/** PATCH — mark message as read */
export async function PATCH(request: Request) {
  const auth = await getAuthFromRequest(request);
  if (!auth) {
    return jsonError('Unauthorized', 401);
  }

  let body: { id?: unknown; status?: unknown };
  try {
    body = await request.json();
  } catch {
    return jsonError('Invalid JSON', 400);
  }

  const id = typeof body.id === 'number' ? body.id : Number(body.id);
  if (!Number.isFinite(id) || id <= 0) {
    return jsonError('Invalid id', 400);
  }

  const status = body.status === 'read' || body.status === 'unread' ? body.status : 'read';

  const { error } = await auth.client
    .from('messages')
    .update({ status })
    .eq('id', id);

  if (error) {
    console.error('[admin/messages] update failed', error.code ?? error.message);
    return jsonError(mapDbError(error.code, 'Update failed'), 500);
  }

  return jsonOk();
}

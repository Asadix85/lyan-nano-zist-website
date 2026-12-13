import { getAuthFromRequest } from '@/lib/supabase/server';
import { sanitizeText } from '@/lib/validation';
import { jsonError, jsonOk, mapDbError } from '@/lib/api-response';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function slugify(text: string): string {
  const base = text
    .trim()
    .toLowerCase()
    .replace(/[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return base || `post-${Date.now()}`;
}

/** GET — list all posts for admin */
export async function GET(request: Request) {
  const auth = await getAuthFromRequest(request);
  if (!auth) {
    return jsonError('Unauthorized', 401);
  }

  const { data, error } = await auth.client
    .from('posts')
    .select('id, title, slug, excerpt, content, cover_image, published, created_at')
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) {
    console.error('[admin/posts] list failed', error.code ?? error.message);
    return jsonError(mapDbError(error.code, 'Failed to load posts'), 500);
  }

  return jsonOk({ data: data ?? [] });
}

/** POST — create post */
export async function POST(request: Request) {
  const auth = await getAuthFromRequest(request);
  if (!auth) {
    return jsonError('Unauthorized', 401);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return jsonError('Invalid JSON', 400);
  }

  const title = sanitizeText(body.title, 300);
  const excerpt = sanitizeText(body.excerpt, 500);
  const content = sanitizeText(body.content, 50_000);
  const cover_image = sanitizeText(body.cover_image, 500) || null;
  let slug = sanitizeText(body.slug, 200);
  if (!slug) slug = slugify(title);
  const published = body.published === false ? false : true;

  if (title.length < 2 || content.length < 1) {
    return jsonError('Title and content are required', 400);
  }

  const { data, error } = await auth.client
    .from('posts')
    .insert([{ title, slug, excerpt, content, cover_image, published }])
    .select('id, title, slug, published, created_at')
    .single();

  if (error) {
    console.error('[admin/posts] insert failed', error.code ?? error.message);
    const msg =
      error.code === '23505'
        ? 'Slug already exists'
        : 'Failed to create post';
    return jsonError(msg, 400);
  }

  return jsonOk({ data });
}

/** PATCH — update published flag or other fields */
export async function PATCH(request: Request) {
  const auth = await getAuthFromRequest(request);
  if (!auth) {
    return jsonError('Unauthorized', 401);
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return jsonError('Invalid JSON', 400);
  }

  const id = typeof body.id === 'number' ? body.id : Number(body.id);
  if (!Number.isFinite(id) || id <= 0) {
    return jsonError('Invalid id', 400);
  }

  const updates: Record<string, unknown> = {};
  if (typeof body.published === 'boolean') updates.published = body.published;
  if (body.title !== undefined) updates.title = sanitizeText(body.title, 300);
  if (body.excerpt !== undefined) updates.excerpt = sanitizeText(body.excerpt, 500);
  if (body.content !== undefined) updates.content = sanitizeText(body.content, 50_000);
  if (body.cover_image !== undefined) {
    updates.cover_image = sanitizeText(body.cover_image, 500) || null;
  }
  if (body.slug !== undefined) updates.slug = sanitizeText(body.slug, 200);

  if (Object.keys(updates).length === 0) {
    return jsonError('No updates', 400);
  }

  const { error } = await auth.client.from('posts').update(updates).eq('id', id);
  if (error) {
    console.error('[admin/posts] update failed', error.code ?? error.message);
    return jsonError(mapDbError(error.code, 'Update failed'), 500);
  }

  return jsonOk();
}

/** DELETE — remove post */
export async function DELETE(request: Request) {
  const auth = await getAuthFromRequest(request);
  if (!auth) {
    return jsonError('Unauthorized', 401);
  }

  const url = new URL(request.url);
  const idParam = url.searchParams.get('id');
  const id = idParam ? Number(idParam) : NaN;
  if (!Number.isFinite(id) || id <= 0) {
    return jsonError('Invalid id', 400);
  }

  const { error } = await auth.client.from('posts').delete().eq('id', id);
  if (error) {
    console.error('[admin/posts] delete failed', error.code ?? error.message);
    return jsonError(mapDbError(error.code, 'Delete failed'), 500);
  }

  return jsonOk();
}

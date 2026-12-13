/**
 * Server-side data access for published blog posts.
 */
import { createServerAnonClient } from '@/lib/supabase/server';
import type { Post, PostListItem } from '@/lib/types';

const LIST_COLUMNS = 'id, title, slug, excerpt, cover_image, created_at';
const DETAIL_COLUMNS =
  'id, title, slug, excerpt, content, cover_image, created_at, published';

export const BLOG_PAGE_SIZE = 9;

function isSafeSlug(slug: string): boolean {
  if (!slug || slug.length > 200) return false;
  if (slug.includes('/') || slug.includes('..') || slug.includes('\\')) return false;
  return /^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(slug);
}

export type PaginatedPosts = {
  posts: PostListItem[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export async function listPublishedPosts(
  limit = 50,
  offset = 0
): Promise<PostListItem[]> {
  try {
    const supabase = createServerAnonClient();
    const safeLimit = Math.min(Math.max(limit, 1), 100);
    const safeOffset = Math.max(offset, 0);

    const { data, error } = await supabase
      .from('posts')
      .select(LIST_COLUMNS)
      .eq('published', true)
      .order('created_at', { ascending: false })
      .range(safeOffset, safeOffset + safeLimit - 1);

    if (error) {
      console.error('[posts] listPublishedPosts', error.code ?? error.message);
      return [];
    }
    return (data as PostListItem[]) ?? [];
  } catch (err) {
    console.error(
      '[posts] listPublishedPosts exception',
      err instanceof Error ? err.message : 'unknown'
    );
    return [];
  }
}

export async function listPublishedPostsPaginated(
  page = 1,
  pageSize = BLOG_PAGE_SIZE
): Promise<PaginatedPosts> {
  const safePage = Math.max(1, Math.floor(page) || 1);
  const safeSize = Math.min(Math.max(pageSize, 1), 50);
  const offset = (safePage - 1) * safeSize;

  try {
    const supabase = createServerAnonClient();
    const { data, error, count } = await supabase
      .from('posts')
      .select(LIST_COLUMNS, { count: 'exact' })
      .eq('published', true)
      .order('created_at', { ascending: false })
      .range(offset, offset + safeSize - 1);

    if (error) {
      console.error('[posts] listPublishedPostsPaginated', error.code ?? error.message);
      return { posts: [], total: 0, page: safePage, pageSize: safeSize, totalPages: 0 };
    }

    const total = count ?? 0;
    return {
      posts: (data as PostListItem[]) ?? [],
      total,
      page: safePage,
      pageSize: safeSize,
      totalPages: Math.max(1, Math.ceil(total / safeSize)) || 0,
    };
  } catch (err) {
    console.error(
      '[posts] listPublishedPostsPaginated exception',
      err instanceof Error ? err.message : 'unknown'
    );
    return { posts: [], total: 0, page: safePage, pageSize: safeSize, totalPages: 0 };
  }
}

export async function getPublishedPostBySlug(
  slug: string
): Promise<Post | null> {
  const normalized = (slug ?? '').trim();
  if (!isSafeSlug(normalized)) return null;

  try {
    const supabase = createServerAnonClient();
    const { data, error } = await supabase
      .from('posts')
      .select(DETAIL_COLUMNS)
      .eq('slug', normalized)
      .eq('published', true)
      .maybeSingle();

    if (error) {
      console.error('[posts] getPublishedPostBySlug', error.code ?? error.message);
      return null;
    }
    return (data as Post) ?? null;
  } catch (err) {
    console.error(
      '[posts] getPublishedPostBySlug exception',
      err instanceof Error ? err.message : 'unknown'
    );
    return null;
  }
}

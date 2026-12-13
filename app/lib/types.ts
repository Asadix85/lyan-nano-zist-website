/** Shared domain types — keep in sync with Supabase schema */

export type MessageStatus = 'unread' | 'read';

export type Message = {
  id: number;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatus | string;
  created_at?: string;
};

export type Post = {
  id: number | string;
  title: string;
  slug: string;
  excerpt?: string | null;
  content?: string | null;
  cover_image?: string | null;
  published: boolean;
  created_at: string;
};

/** Public blog list item (subset of columns) */
export type PostListItem = Pick<
  Post,
  'id' | 'title' | 'slug' | 'excerpt' | 'cover_image' | 'created_at'
>;

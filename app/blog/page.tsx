import { supabase } from '@/lib/supabase';
import type { Metadata } from 'next';
import BlogClient from './BlogClient';

export const metadata: Metadata = {
    title: 'اخبار و مقالات | Blog',
    description: 'Articles and news from Lyan Nano Zist on biotechnology and bacteriophage diagnostics.',
};

async function getPosts() {
    const { data: posts } = await supabase
        .from('posts')
        .select('*')
        .eq('published', true)
        .order('created_at', { ascending: false });

    return posts ?? [];
}

export default async function BlogPage() {
    const posts = await getPosts();
    return <BlogClient posts={posts} />;
}

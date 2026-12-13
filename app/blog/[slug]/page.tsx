import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getPublishedPostBySlug } from '@/lib/posts';
import SafeImage from '../../components/SafeImage';

export const revalidate = 60;

async function getPost(slug: string) {
    return getPublishedPostBySlug(slug);
}

export async function generateMetadata({
                                           params,
                                       }: {
    params: Promise<{ slug: string }>;
}): Promise<Metadata> {
    const { slug } = await params;
    const post = await getPost(slug);
    if (!post) return { title: 'مقاله یافت نشد' };
    return {
        title: post.title,
        description: post.excerpt || post.title,
    };
}

export default async function PostPage({
                                           params,
                                       }: {
    params: Promise<{ slug: string }>;
}) {
    const { slug } = await params;
    const post = await getPost(slug);

    if (!post) notFound();

    return (
        <div className="flex flex-col overflow-hidden">

            {/* Hero */}
            <section className="relative bg-brand-dark bg-dark-scientific text-white py-16 lg:py-20">
                <div className="container mx-auto px-6 max-w-3xl relative z-10">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-brand-cyan font-bold text-sm mb-8 hover:text-brand-gold transition"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                        بازگشت به مقالات
                    </Link>

                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-6">
                        {post.title}
                    </h1>

                    <div className="flex flex-wrap items-center gap-4 text-white/55 text-sm font-medium">
            <span className="inline-flex items-center gap-1.5">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
              </svg>
                {post.created_at ? new Date(post.created_at).toLocaleDateString('fa-IR') : ''}
            </span>
                        {post.excerpt && (
                            <span className="hidden sm:inline text-white/30">|</span>
                        )}
                        {post.excerpt && (
                            <span className="line-clamp-1 max-w-md text-white/55">{post.excerpt}</span>
                        )}
                    </div>
                </div>
            </section>

            {/* Content */}
            <section className="bg-white py-12 lg:py-16">
                <div className="container mx-auto px-6 max-w-3xl">
                    <article className="bg-brand-soft/30 rounded-3xl border border-brand-cyan/10 p-8 md:p-12">
                        {post.cover_image && (
                            <div className="relative w-full aspect-[16/9] mb-10 rounded-2xl overflow-hidden shadow-md bg-brand-dark/5">
                                <SafeImage
                                    src={post.cover_image}
                                    alt={post.title}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 100vw, 768px"
                                    priority
                                />
                            </div>
                        )}

                        <div className="prose prose-lg max-w-none text-brand-dark/80 font-medium leading-loose">
                            {(post.content || '')
                                .split('\n')
                                .map((paragraph: string, idx: number) =>
                                    paragraph.trim() ? (
                                        <p key={idx} className="mb-5 last:mb-0">
                                            {paragraph}
                                        </p>
                                    ) : null
                                )}
                        </div>
                    </article>

                    {/* Bottom nav */}
                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <Link
                            href="/blog"
                            className="inline-flex items-center gap-2 text-brand-cyan font-bold hover:gap-3 transition-all"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                            همه مقالات
                        </Link>
                        <Link
                            href="/contact"
                            className="inline-flex items-center justify-center bg-brand-cyan text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-brand-dark transition"
                        >
                            تماس با ما
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

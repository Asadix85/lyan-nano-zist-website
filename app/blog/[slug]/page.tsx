import { notFound } from 'next/navigation';
import Link from 'next/link';
import type { Metadata } from 'next';
import { getBlogPost, getBlogPage } from '@/lib/blogData';
import SafeImage from '../../components/SafeImage';
import Reveal from '../../components/Reveal';
import LogoMark from '../../components/LogoMark';

export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const post = await getBlogPost(slug);
    if (!post) return { title: 'مقاله یافت نشد' };
    return {
        title: post.title,
        description: post.excerpt || post.title,
        alternates: { canonical: `/blog/${encodeURIComponent(slug)}` },
        openGraph: {
            title: post.title,
            description: post.excerpt || post.title,
            url: `/blog/${encodeURIComponent(slug)}`,
            type: 'article',
            publishedTime: post.created_at || undefined,
            images: post.cover_image ? [{ url: post.cover_image, alt: post.title }] : undefined,
        },
        twitter: {
            card: post.cover_image ? 'summary_large_image' : 'summary',
            title: post.title,
            description: post.excerpt || post.title,
            images: post.cover_image ? [post.cover_image] : undefined,
        },
    };
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getBlogPost(slug);
    if (!post) notFound();

    const words = (post.content || '').split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.round(words / 180));
    const faNum = (n: number) => new Intl.NumberFormat('fa-IR').format(n);
    const { posts: more } = await getBlogPage(1);
    const nextReads = more.filter((p) => p.slug !== slug).slice(0, 2);
    const paragraphs = (post.content || '').split('\n').filter((p) => p.trim());
    const articleJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        description: post.excerpt || post.title,
        datePublished: post.created_at || undefined,
        image: post.cover_image ? [post.cover_image] : undefined,
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://lyannanozist.com/blog/${encodeURIComponent(slug)}`,
        },
        author: { '@type': 'Organization', name: 'لیان نانو زیست' },
        publisher: {
            '@type': 'Organization',
            name: 'لیان نانو زیست',
            logo: { '@type': 'ImageObject', url: 'https://lyannanozist.com/logo.final-1.png' },
        },
    };

    return (
        <div className="flex flex-col overflow-hidden">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(articleJsonLd).replace(/</g, '\\u003c'),
                }}
            />
            <section className="relative bg-brand-deep text-white overflow-hidden"
                     style={{ backgroundImage: 'radial-gradient(circle at 85% 10%, rgba(0,153,153,.22), transparent 46%), radial-gradient(circle at 8% 90%, rgba(255,204,102,.09), transparent 40%), repeating-linear-gradient(-18deg, transparent 0, transparent 48px, rgba(23,227,212,.03) 48px, rgba(23,227,212,.03) 49px), linear-gradient(180deg,#012a2a,#003333)' }}>
                <div className="aurora-blob animate-drift w-[360px] h-[360px] -top-24 -start-20 bg-brand-cyan/20" />
                <div className="container mx-auto px-6 max-w-3xl pt-32 pb-24 lg:pt-36 relative z-10">
                    <Link href="/blog" className="inline-flex items-center gap-2 text-brand-glow font-bold text-sm mb-8 hover:text-brand-gold transition group">
                        <svg className="w-4 h-4 rtl:scale-x-[-1] transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
                        بازگشت به مقالات
                    </Link>
                    <h1 className="text-3xl md:text-4xl lg:text-[2.8rem] font-black leading-tight mb-6 animate-fade-in-up">{post.title}</h1>
                    <div className="flex flex-wrap items-center gap-3 text-white/60 text-sm font-medium animate-fade-in-up" style={{ animationDelay: '120ms' }}>
            <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5">
              <svg className="w-4 h-4 text-brand-glow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>
                {post.created_at ? new Date(post.created_at).toLocaleDateString('fa-IR') : ''}
            </span>
                        <span className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 rounded-full px-3.5 py-1.5">
              <svg className="w-4 h-4 text-brand-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 3" /></svg>
                            {faNum(minutes)} دقیقه مطالعه
            </span>
                    </div>
                    {post.excerpt && <p className="mt-6 text-white/65 text-lg font-medium leading-relaxed max-w-2xl animate-fade-in-up" style={{ animationDelay: '240ms' }}>{post.excerpt}</p>}
                </div>
            </section>

            <section className="bg-brand-paper pb-16" style={{ backgroundImage: 'radial-gradient(circle at 95% 5%, rgba(0,153,153,.07), transparent 45%)' }}>
                <div className="container mx-auto px-6 max-w-3xl">
                    {post.cover_image && (
                        <div className="relative -mt-14 z-10 w-full aspect-[16/9] rounded-[2rem] overflow-hidden shadow-2xl ring-4 ring-white bg-brand-deep animate-scale-in">
                            <SafeImage src={post.cover_image} alt={post.title} fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />
                        </div>
                    )}
                    <Reveal className={post.cover_image ? 'mt-10' : 'pt-12'}>
                        <article className="bg-white rounded-[2rem] border border-brand-dark/5 shadow-xl p-8 md:p-12">
                            <div className="max-w-none">
                                {paragraphs.map((paragraph, idx) => (
                                    <p key={idx} className={`mb-6 last:mb-0 leading-loose ${idx === 0 ? 'text-lg font-semibold text-brand-dark border-s-4 border-brand-gold ps-5' : 'text-brand-dark/75 font-medium text-[1.05rem]'}`}>
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        </article>
                    </Reveal>

                    {nextReads.length > 0 && (
                        <Reveal className="mt-12">
                            <h2 className="text-xl font-black text-brand-dark mb-5 flex items-center gap-3">
                                <span className="w-8 h-1 rounded bg-gradient-to-r from-brand-cyan to-brand-gold" />
                                ادامه مطالعه
                            </h2>
                            <div className="grid sm:grid-cols-2 gap-5">
                                {nextReads.map((p, i) => (
                                    <Link key={p.id} href={`/blog/${p.slug}`}
                                          className="reveal-child group bg-white rounded-2xl border border-brand-dark/5 overflow-hidden shadow-sm card-lift flex flex-col"
                                          style={{ '--rd': `${i * 110}ms` } as React.CSSProperties}>
                                        <div className="relative h-32 bg-brand-deep overflow-hidden">
                                            {p.cover_image ? (
                                                <SafeImage src={p.cover_image} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 33vw" />
                                            ) : (
                                                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-deep to-brand-cyan/60">
                                                    <LogoMark variant="cyan" className="w-10 h-10 opacity-60" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-5">
                                            <div className="text-[11px] font-bold text-brand-cyan mb-1.5">{p.created_at ? new Date(p.created_at).toLocaleDateString('fa-IR') : ''}</div>
                                            <h3 className="font-bold text-brand-dark group-hover:text-brand-cyan transition-colors line-clamp-2 leading-snug">{p.title}</h3>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </Reveal>
                    )}

                    <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <Link href="/blog" className="inline-flex items-center gap-2 text-brand-cyan font-bold hover:gap-3 transition-all group">
                            <svg className="w-4 h-4 rtl:scale-x-[-1]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 18l-6-6 6-6" /></svg>
                            همه مقالات
                        </Link>
                        <Link href="/contact" className="inline-flex items-center justify-center bg-brand-cyan text-white px-6 py-3 rounded-xl font-bold text-sm hover:bg-brand-dark hover:-translate-y-0.5 transition shadow-md">تماس با ما</Link>
                    </div>
                </div>
            </section>

            <section className="bg-brand-dark bg-dark-scientific py-14">
                <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6 max-w-4xl">
                    <div className="flex items-center gap-4">
                        <LogoMark className="w-14 h-14" />
                        <div>
                            <div className="text-white font-black text-lg">پژوهش شما، نقطهٔ شروع است</div>
                            <div className="text-white/50 text-sm font-medium">برای همکاری پژوهشی یا مشاورهٔ فنی با ما در تماس باشید.</div>
                        </div>
                    </div>
                    <Link href="/?product=general#consultation" className="btn-shimmer text-brand-deep px-7 py-3.5 rounded-2xl font-black text-sm hover:-translate-y-0.5 transition shadow-xl shadow-brand-gold/20 whitespace-nowrap">درخواست مشاوره</Link>
                </div>
            </section>
        </div>
    );
}
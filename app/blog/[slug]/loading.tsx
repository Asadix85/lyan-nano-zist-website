export default function PostLoading() {
    return (
        <div className="flex flex-col overflow-hidden" aria-hidden>
            <section className="bg-brand-deep bg-dark-scientific">
                <div className="container mx-auto px-6 max-w-3xl pt-32 pb-24">
                    <div className="h-4 w-32 rounded-lg bg-white/10 animate-pulse mb-8" />
                    <div className="h-10 w-full rounded-2xl bg-white/10 animate-pulse mb-4" />
                    <div className="h-10 w-2/3 rounded-2xl bg-white/10 animate-pulse mb-6" />
                    <div className="flex gap-3">
                        <div className="h-8 w-32 rounded-full bg-white/5 animate-pulse" />
                        <div className="h-8 w-32 rounded-full bg-white/5 animate-pulse" />
                    </div>
                </div>
            </section>
            <section className="bg-brand-paper pb-16">
                <div className="container mx-auto px-6 max-w-3xl">
                    <div className="-mt-14 w-full aspect-[16/9] rounded-[2rem] bg-brand-soft animate-pulse ring-4 ring-white" />
                    <div className="mt-10 bg-white rounded-[2rem] border border-brand-dark/5 p-8 md:p-12 space-y-4">
                        {[0, 1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className={`h-4 rounded-lg bg-brand-soft/70 animate-pulse ${i % 3 === 2 ? 'w-2/3' : 'w-full'}`} />
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
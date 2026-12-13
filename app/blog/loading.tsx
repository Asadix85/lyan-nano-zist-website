export default function BlogLoading() {
    return (
        <div className="flex flex-col overflow-hidden" aria-hidden>
            <section className="bg-brand-deep bg-dark-scientific">
                <div className="container mx-auto px-6 pt-32 pb-16 max-w-3xl text-center">
                    <div className="h-7 w-40 mx-auto rounded-full bg-white/10 animate-pulse" />
                    <div className="h-11 w-3/4 mx-auto mt-5 rounded-2xl bg-white/10 animate-pulse" />
                    <div className="h-5 w-full mx-auto mt-5 rounded-xl bg-white/5 animate-pulse" />
                </div>
            </section>
            <div className="bg-brand-cream/90 border-b border-brand-dark/10">
                <div className="container mx-auto px-6 py-3.5 flex gap-3">
                    <div className="h-11 flex-1 max-w-md rounded-xl bg-white animate-pulse" />
                    <div className="h-11 w-40 rounded-xl bg-white animate-pulse" />
                    <div className="h-11 w-24 rounded-xl bg-white animate-pulse" />
                </div>
            </div>
            <section className="bg-white py-12 lg:py-16">
                <div className="container mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
                    {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="rounded-3xl border border-brand-dark/5 overflow-hidden shadow-sm">
                            <div className="h-48 bg-brand-soft animate-pulse" />
                            <div className="p-6 space-y-3">
                                <div className="h-5 w-3/4 rounded-lg bg-brand-soft animate-pulse" />
                                <div className="h-4 w-full rounded-lg bg-brand-soft/70 animate-pulse" />
                                <div className="h-4 w-2/3 rounded-lg bg-brand-soft/70 animate-pulse" />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
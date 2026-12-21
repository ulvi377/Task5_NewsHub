import { Suspense } from "react";
import { getCachedNews } from "@/lib/api";
import { NewsBrowser } from "@/components/news-browser";
import { CacheTimestamp } from "@/components/cache-timestamp";
import { LoadingSkeleton } from "@/components/loading-skeleton";

async function NewsCatalog({ initialCategory }: { initialCategory: string }) {
  "use cache";
  const result = await getCachedNews();
  return (
    <>
      <NewsBrowser posts={result.data} initialCategory={initialCategory} />
      <div className="mt-5 flex flex-wrap justify-between gap-2">
        <CacheTimestamp value={result.generatedAt} />
        <span className="text-[11px] text-[var(--muted)]">Cached catalog · Tags: news, news-list</span>
      </div>
    </>
  );
}

export default async function NewsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const params = await searchParams;
  const initialCategory = params.category ?? "all";
  return (
    <section className="page-container py-12 sm:py-16">
      <div className="mb-10">
        <p className="mb-2 text-xs font-extrabold uppercase tracking-[.2em] text-[var(--accent)]">Explore the latest</p>
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">All News</h1>
        <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">Search the latest stories and filter by topic.</p>
      </div>
      <Suspense fallback={<LoadingSkeleton />}><NewsCatalog initialCategory={initialCategory} /></Suspense>
    </section>
  );
}

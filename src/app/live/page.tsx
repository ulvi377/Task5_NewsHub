
import { Suspense } from "react";
import { Radio, RefreshCw } from "lucide-react";
import { getLiveNews } from "@/lib/api";
import { NewsGrid } from "@/components/news-grid";
import { LoadingSkeleton } from "@/components/loading-skeleton";

async function LiveFeedContent() {
  const posts = await getLiveNews();

  return (
    <div>
      <div className="mb-5 flex items-center gap-2 text-xs text-[var(--muted)]">
        <RefreshCw size={13} />
        Requested from API at {new Date().toLocaleTimeString()}
      </div>
      <NewsGrid posts={posts} />
    </div>
  );
}

export default function LivePage() {
  return (
    <section className="page-container py-12 sm:py-16">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.2em] text-[var(--accent)]">
            <Radio size={14} /> Live updates
          </p>
          <h1 className="text-4xl font-black tracking-tight sm:text-5xl">
            Live Feed
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">
            This page requests fresh data from the API and does not use the NewsHub data cache.
          </p>
        </div>

        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-bold text-emerald-600">
          Dynamic · No cache
        </span>
      </div>

      <Suspense fallback={<LoadingSkeleton />}>
        <LiveFeedContent />
      </Suspense>
    </section>
  );
}

import { Activity, Clock3, Database, Layers3, Zap } from "lucide-react";
import { getCachedFeaturedNews, getCachedNews, getCachedNewsById } from "@/lib/api";
import { CacheTimestamp } from "@/components/cache-timestamp";
import { DashboardControls } from "@/components/dashboard-controls";

export default async function CacheDashboardPage() {
  const [news, featured, selected] = await Promise.all([
    getCachedNews(),
    getCachedFeaturedNews(),
    getCachedNewsById(1),
  ]);

  const cards = [
    { label: "News catalog", detail: `${news.data.length} posts`, timestamp: news.generatedAt, tag: "news-list", icon: Database },
    { label: "Featured news", detail: `${featured.data.length} featured posts`, timestamp: featured.generatedAt, tag: "featured-news", icon: Zap },
    { label: "Selected article", detail: selected.data ? selected.data.title : "Article not found", timestamp: selected.generatedAt, tag: "news-1", icon: Layers3 },
  ];

  return (
    <section className="page-container py-12 sm:py-16">
      <div className="mb-9">
        <p className="mb-2 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.2em] text-[var(--accent)]"><Activity size={14} /> Developer tools</p>
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Cache Dashboard</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">Inspect cached sections and trigger invalidation operations. Timestamps are generated inside cached functions and change when their cache entry is regenerated.</p>
      </div>

      <div className="mb-10 grid gap-4 lg:grid-cols-3">
        {cards.map(({ label, detail, timestamp, tag, icon: Icon }) => (
          <div key={tag} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
            <div className="mb-5 flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--soft)]"><Icon size={19} /></span>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold text-emerald-600">CACHED</span>
            </div>
            <h2 className="font-extrabold">{label}</h2>
            <p className="mt-1 truncate text-sm text-[var(--muted)]">{detail}</p>
            <div className="mt-4 border-t border-[var(--line)] pt-3">
              <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[var(--muted)]">Cache tag: {tag}</p>
              <CacheTimestamp value={timestamp} />
            </div>
          </div>
        ))}
      </div>

      <div className="mb-10 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-7">
        <h2 className="mb-2 text-xl font-black">Cache operations</h2>
        <p className="mb-6 text-sm text-[var(--muted)]">Actions run on the server. After a successful operation, the current route is refreshed.</p>
        <DashboardControls />
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--soft)] p-5 sm:p-7">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-black"><Clock3 size={18} /> What each operation changes</h2>
        <div className="grid gap-4 text-sm leading-6 text-[var(--muted)] md:grid-cols-2">
          <p><strong className="text-[var(--text)]">Invalidate All News:</strong> marks the general news, catalog and featured tags stale. Their cached output is regenerated when requested.</p>
          <p><strong className="text-[var(--text)]">Invalidate Selected News:</strong> uses updateTag for one article, expiring its entry immediately, then revalidates its detail path.</p>
          <p><strong className="text-[var(--text)]">Revalidate Featured News:</strong> marks only the featured-news tag stale and revalidates the homepage.</p>
          <p><strong className="text-[var(--text)]">Refresh Page:</strong> requests a new server render. It does not by itself invalidate persistent tagged cache entries.</p>
        </div>
      </div>
    </section>
  );
}

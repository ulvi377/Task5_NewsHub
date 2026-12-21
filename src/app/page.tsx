import Link from "next/link";
import { ArrowRight, TrendingUp, Zap } from "lucide-react";
import { getCachedFeaturedNews, getCachedNews } from "@/lib/api";
import { NewsGrid } from "@/components/news-grid";
import { SectionHeading } from "@/components/section-heading";
import { CacheTimestamp } from "@/components/cache-timestamp";

// Page-level cache: this page output is cached as a unit.
export default async function HomePage() {
  "use cache";
  const [featured, latest] = await Promise.all([getCachedFeaturedNews(), getCachedNews()]);
  const hero = featured.data[0];

  return (
    <>
      <section className="page-container pt-10 sm:pt-14">
        <div className="mb-6 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.18em] text-[var(--accent)]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent)]" /> The daily briefing
        </div>
        {hero && (
          <Link href={`/news/${hero.id}`} className="group relative block overflow-hidden rounded-[26px] bg-[#171b24]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,#e5484d66,transparent_30%),linear-gradient(110deg,#10141c,#252b38)]" />
            <div className="absolute -right-10 top-0 h-[420px] w-[420px] rounded-full border-[70px] border-white/[.04] sm:right-10" />
            <div className="relative grid min-h-[390px] items-end gap-8 p-7 text-white sm:min-h-[440px] sm:grid-cols-[1.2fr_.8fr] sm:items-center sm:p-12">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider backdrop-blur"><Zap size={13} /> Featured story</span>
                <h1 className="mt-6 text-4xl font-black leading-[1.08] tracking-tight sm:text-6xl">{hero.title}</h1>
                <p className="mt-5 line-clamp-3 max-w-xl text-sm leading-7 text-white/65 sm:text-base">{hero.body}</p>
                <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-bold text-white transition group-hover:gap-4">Read full story <ArrowRight size={17} /></span>
              </div>
              <div className="hidden h-64 items-center justify-center sm:flex">
                <div className="relative flex h-56 w-56 rotate-6 items-center justify-center rounded-[42px] border border-white/20 bg-white/[.06] shadow-2xl backdrop-blur">
                  <TrendingUp size={92} strokeWidth={1} className="text-white/80" />
                  <span className="absolute -bottom-5 -left-7 rounded-xl bg-white px-4 py-3 text-xs font-black text-slate-900">TOP STORY / 01</span>
                </div>
              </div>
            </div>
          </Link>
        )}
        <div className="mt-4 flex flex-wrap justify-between gap-2">
          <CacheTimestamp value={featured.generatedAt} />
          <span className="text-[11px] text-[var(--muted)]">Featured component · Custom cache profile</span>
        </div>
      </section>

      <section className="page-container py-16">
        <SectionHeading eyebrow="Stay informed" title="Latest headlines" description="A curated look at the stories and conversations shaping the day." href="/news" />
        <NewsGrid posts={latest.data.slice(0, 9)} />
        <div className="mt-4 flex flex-wrap justify-between gap-2">
          <CacheTimestamp value={latest.generatedAt} />
          <span className="text-[11px] text-[var(--muted)]">News catalog · Function-level cache</span>
        </div>
      </section>
    </>
  );
}


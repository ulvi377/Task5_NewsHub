import Link from "next/link";
import { ArrowUpRight, Hash } from "lucide-react";
import { getCachedNews } from "@/lib/api";
import { CacheTimestamp } from "@/components/cache-timestamp";

export default async function CategoriesPage() {
  const result = await getCachedNews();
  const categoryMap = new Map<string, number>();
  result.data.forEach((post) => post.tags.forEach((tag) => categoryMap.set(tag, (categoryMap.get(tag) ?? 0) + 1)));
  const categories = Array.from(categoryMap.entries()).sort((a, b) => b[1] - a[1]);

  return (
    <section className="page-container py-12 sm:py-16">
      <p className="mb-2 text-xs font-extrabold uppercase tracking-[.2em] text-[var(--accent)]">Browse by topic</p>
      <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Categories</h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">Find the stories that matter to you, organized by topic.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(([category, count], index) => (
          <Link key={category} href={`/news?category=${encodeURIComponent(category)}`} className="group flex items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:-translate-y-1 hover:border-[var(--accent)]">
            <div className="flex items-center gap-4">
              <span className={`flex h-12 w-12 items-center justify-center rounded-xl text-white ${["bg-rose-500","bg-sky-500","bg-violet-500","bg-emerald-500","bg-amber-500"][index % 5]}`}><Hash size={21} /></span>
              <span><strong className="block text-base font-extrabold capitalize">{category.replaceAll("-", " ")}</strong><small className="mt-1 block text-xs text-[var(--muted)]">{count} stories</small></span>
            </div>
            <ArrowUpRight size={18} className="text-[var(--muted)] transition group-hover:text-[var(--accent)]" />
          </Link>
        ))}
      </div>
      <div className="mt-5"><CacheTimestamp value={result.generatedAt} /></div>
    </section>
  );
}

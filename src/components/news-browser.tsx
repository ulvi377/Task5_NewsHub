"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import type { NewsPost } from "@/types/news";
import { NewsGrid } from "@/components/news-grid";

export function NewsBrowser({ posts, initialCategory = "all" }: { posts: NewsPost[]; initialCategory?: string }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);

  const categories = useMemo(
    () => Array.from(new Set(posts.flatMap((post) => post.tags ?? []))).sort(),
    [posts],
  );

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesQuery = !normalized || `${post.title} ${post.body} ${post.tags.join(" ")}`.toLowerCase().includes(normalized);
      const matchesCategory = category === "all" || post.tags.includes(category);
      return matchesQuery && matchesCategory;
    });
  }, [posts, query, category]);

  return (
    <div>
      <div className="mb-7 flex flex-col gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3 sm:flex-row">
        <label className="flex flex-1 items-center gap-3 rounded-xl bg-[var(--soft)] px-4">
          <Search size={18} className="text-[var(--muted)]" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search news, topics..." className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[var(--muted)]" />
        </label>
        <label className="flex items-center gap-2 rounded-xl bg-[var(--soft)] px-4">
          <SlidersHorizontal size={17} className="text-[var(--muted)]" />
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-12 min-w-36 bg-transparent text-sm font-semibold capitalize outline-none">
            <option value="all">All categories</option>
            {categories.map((item) => <option key={item} value={item}>{item.replaceAll("-", " ")}</option>)}
          </select>
        </label>
      </div>
      <div className="mb-4 text-xs font-semibold text-[var(--muted)]">{filtered.length} stories found</div>
      <NewsGrid posts={filtered} />
    </div>
  );
}

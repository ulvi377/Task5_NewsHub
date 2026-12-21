import type { NewsPost } from "@/types/news";
import { NewsCard } from "@/components/news-card";

export function NewsGrid({ posts }: { posts: NewsPost[] }) {
  if (!posts.length) {
    return <div className="rounded-2xl border border-dashed border-[var(--line)] p-12 text-center text-[var(--muted)]">No news found. Try another search.</div>;
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {posts.map((post, index) => <NewsCard key={post.id} post={post} index={index} />)}
    </div>
  );
}

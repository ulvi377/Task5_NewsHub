import Link from "next/link";
import { ArrowUpRight, Eye, Heart } from "lucide-react";
import type { NewsPost } from "@/types/news";

const gradients = [
  "from-orange-500 to-rose-600",
  "from-cyan-500 to-blue-700",
  "from-violet-500 to-fuchsia-700",
  "from-emerald-500 to-teal-700",
  "from-amber-400 to-orange-600",
  "from-slate-500 to-slate-800",
];

function categoryName(tags: string[]) {
  return tags?.[0]?.replaceAll("-", " ") ?? "General";
}

export function NewsCard({ post, index = 0 }: { post: NewsPost; index?: number }) {
  return (
    <article className="news-card group">
      <Link href={`/news/${post.id}`} className="block">
        <div className={`relative flex aspect-[16/9] items-end overflow-hidden bg-gradient-to-br ${gradients[index % gradients.length]} p-5`}>
          <div className="absolute -right-8 -top-10 h-44 w-44 rounded-full border-[28px] border-white/10 transition-transform duration-500 group-hover:scale-125" />
          <div className="absolute right-7 top-7 h-20 w-20 rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm" />
          <span className="relative rounded-full bg-black/25 px-3 py-1.5 text-xs font-bold capitalize text-white backdrop-blur-md">
            {categoryName(post.tags)}
          </span>
          <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
            <ArrowUpRight size={18} />
          </span>
        </div>
        <div className="p-5">
          <div className="mb-3 flex items-center gap-2 text-xs text-[var(--muted)]">
            <span>NewsHub Desk</span><span>·</span><span>4 min read</span>
          </div>
          <h3 className="line-clamp-2 text-lg font-extrabold leading-snug tracking-tight transition-colors group-hover:text-[var(--accent)]">
            {post.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--muted)]">{post.body}</p>
          <div className="mt-5 flex items-center gap-4 border-t border-[var(--line)] pt-4 text-xs text-[var(--muted)]">
            <span className="inline-flex items-center gap-1"><Heart size={14} /> {post.reactions?.likes ?? 0}</span>
            <span className="inline-flex items-center gap-1"><Eye size={14} /> {post.views ?? 0}</span>
            <span className="ml-auto font-bold text-[var(--accent)]">Read story <span aria-hidden>↗</span></span>
          </div>
        </div>
      </Link>
    </article>
  );
}

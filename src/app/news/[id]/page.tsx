import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Eye, Heart } from "lucide-react";
import { getCachedNewsById } from "@/lib/api";
import { CacheTimestamp } from "@/components/cache-timestamp";

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const newsId = Number(id);
  if (!Number.isInteger(newsId) || newsId < 1) notFound();

  const result = await getCachedNewsById(newsId);
  const post = result.data;
  if (!post) notFound();

  return (
    <article className="page-container max-w-4xl py-12 sm:py-16">
      <Link href="/news" className="mb-8 inline-flex items-center gap-2 text-sm font-bold text-[var(--muted)] hover:text-[var(--accent)]"><ArrowLeft size={16} /> Back to news</Link>
      <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent)]">
        <span>NewsHub Journal</span><span className="text-[var(--muted)]">/</span><span>Article #{post.id}</span>
      </div>
      <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">{post.title}</h1>
      <div className="mt-6 flex flex-wrap items-center gap-5 border-y border-[var(--line)] py-5 text-xs text-[var(--muted)]">
        <span>By NewsHub Editorial</span>
        <span className="inline-flex items-center gap-1"><Heart size={14} /> {post.reactions.likes} likes</span>
        <span className="inline-flex items-center gap-1"><Eye size={14} /> {post.views} views</span>
      </div>
      <div className="my-9 flex aspect-[16/7] items-center justify-center overflow-hidden rounded-3xl bg-[radial-gradient(circle_at_70%_25%,#ffffff30,transparent_25%),linear-gradient(135deg,#e5484d,#292f48)]">
        <span className="text-7xl font-black tracking-tighter text-white/90 sm:text-9xl">NH<span className="text-white/40">.</span></span>
      </div>
      <div className="prose-news max-w-3xl">
        <p className="!mt-0 text-xl font-semibold leading-8 !text-[var(--text)]">{post.body}</p>
        <p>{post.body} This report is part of the NewsHub editorial feed. Our platform brings related topics together so readers can explore the context behind each story.</p>
        <p>As the conversation develops, readers can follow the topic and discover more perspectives through the categories and latest news sections.</p>
      </div>
      <div className="mt-9 flex flex-wrap gap-2">
        {post.tags.map((tag) => <span key={tag} className="rounded-full bg-[var(--soft)] px-3 py-1.5 text-xs font-bold capitalize text-[var(--muted)]">{tag}</span>)}
      </div>
      <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-[var(--line)] pt-5">
        <CacheTimestamp value={result.generatedAt} />
        <span className="text-[11px] text-[var(--muted)]">Detail component · Tag: news-{post.id}</span>
      </div>
    </article>
  );
}

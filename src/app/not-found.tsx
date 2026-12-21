import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-container flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-black uppercase tracking-[.2em] text-[var(--accent)]">404 · Not found</p>
      <h1 className="mt-4 text-5xl font-black">Story not found</h1>
      <p className="mt-3 text-sm text-[var(--muted)]">The article may have been removed or the link is incorrect.</p>
      <Link href="/news" className="mt-7 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-bold text-white">Explore news</Link>
    </section>
  );
}

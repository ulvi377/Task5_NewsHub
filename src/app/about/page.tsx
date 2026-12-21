import { BookOpen, Globe2, ShieldCheck, Sparkles } from "lucide-react";

export const metadata = {
  title: "About — NewsHub",
  description: "About the NewsHub modern news platform.",
};

// Static About page: no data fetching and no dynamic APIs.
export default function AboutPage() {
  const features = [
    { icon: Globe2, title: "A wider perspective", text: "Explore topics and discover stories from a range of categories." },
    { icon: BookOpen, title: "Reader first", text: "A clean reading experience built for desktop, tablet and mobile." },
    { icon: ShieldCheck, title: "Thoughtful technology", text: "Next.js Cache Components demonstrate efficient data delivery." },
    { icon: Sparkles, title: "Always evolving", text: "A practical learning project designed around modern web standards." },
  ];

  return (
    <section className="page-container py-16 sm:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex rounded-full bg-[var(--accent)]/10 px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-[var(--accent)]">About NewsHub</span>
        <h1 className="mt-7 text-5xl font-black leading-tight tracking-tight sm:text-7xl">Stories that <span className="text-[var(--accent)]">matter.</span></h1>
        <p className="mt-7 text-base leading-8 text-[var(--muted)]">NewsHub is a modern news platform concept built to make discovering information simple, fast and enjoyable. It combines a focused editorial interface with modern caching and rendering techniques.</p>
      </div>
      <div className="mt-16 grid gap-4 sm:grid-cols-2">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7">
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--soft)] text-[var(--accent)]"><Icon size={22} /></span>
            <h2 className="text-lg font-extrabold">{title}</h2>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">{text}</p>
          </div>
        ))}
      </div>
  
    </section>
  );
}

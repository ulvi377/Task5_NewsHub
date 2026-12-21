import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  href,
  linkLabel = "View all",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
      <div>
        {eyebrow && <p className="mb-2 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">{eyebrow}</p>}
        <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{title}</h2>
        {description && <p className="mt-2 max-w-xl text-sm leading-6 text-[var(--muted)]">{description}</p>}
      </div>
      {href && (
        <Link href={href} className="inline-flex items-center gap-2 text-sm font-bold text-[var(--accent)]">
          {linkLabel} <ArrowRight size={16} />
        </Link>
      )}
    </div>
  );
}

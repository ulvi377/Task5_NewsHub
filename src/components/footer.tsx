
import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-[var(--line)]">
      <div className="page-container flex flex-col justify-between gap-4 py-8 sm:flex-row sm:items-center">
        <p className="text-sm text-[var(--muted)]">
          © 2026 NewsHub. All rights reserved.
        </p>

        <div className="flex gap-5 text-sm text-[var(--muted)]">
          <Link href="/about" className="hover:text-[var(--text)]">
            About
          </Link>

          <Link href="/news" className="hover:text-[var(--text)]">
            Latest news
          </Link>

          <Link href="/cache-dashboard" className="hover:text-[var(--text)]">
            Cache dashboard
          </Link>
        </div>
      </div>
    </footer>
  );
}

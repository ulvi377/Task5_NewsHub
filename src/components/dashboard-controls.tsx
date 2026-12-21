"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw, RotateCcw, Zap, Layers3 } from "lucide-react";
import {
  invalidateAllNews,
  invalidateSelectedNews,
  revalidateFeaturedNews,
} from "@/lib/actions";

export function DashboardControls() {
  const router = useRouter();
  const [newsId, setNewsId] = useState("1");
  const [message, setMessage] = useState("");
  const [isPending, startTransition] = useTransition();

  function run(action: () => Promise<{ message: string }>) {
    startTransition(async () => {
      try {
        const result = await action();
        setMessage(result.message);
        router.refresh();
      } catch (error) {
        setMessage(error instanceof Error ? error.message : "Something went wrong.");
      }
    });
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <button type="button" disabled={isPending} onClick={() => { router.refresh(); setMessage("Current route refreshed."); }} className="dashboard-button">
          <span className="dashboard-icon bg-sky-500/10 text-sky-600"><RefreshCw size={20} /></span>
          <span className="text-left"><strong>Refresh Page</strong><small>Request a fresh server render for this route.</small></span>
        </button>
        <button type="button" disabled={isPending} onClick={() => run(invalidateAllNews)} className="dashboard-button">
          <span className="dashboard-icon bg-rose-500/10 text-rose-600"><Layers3 size={20} /></span>
          <span className="text-left"><strong>Invalidate All News</strong><small>Mark news list, featured and news data as stale.</small></span>
        </button>
        <div className="dashboard-button md:col-span-2">
          <span className="dashboard-icon bg-amber-500/10 text-amber-600"><Zap size={20} /></span>
          <div className="min-w-0 flex-1">
            <strong>Invalidate Selected News</strong>
            <small>Immediately expire the cache entry for one article.</small>
            <div className="mt-3 flex gap-2">
              <input type="number" min="1" value={newsId} onChange={(event) => setNewsId(event.target.value)} className="w-28 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-3 py-2 text-sm outline-none" aria-label="News ID" />
              <button type="button" disabled={isPending} onClick={() => run(() => invalidateSelectedNews(Number(newsId)))} className="action-button">Invalidate</button>
            </div>
          </div>
        </div>
        <button type="button" disabled={isPending} onClick={() => run(revalidateFeaturedNews)} className="dashboard-button md:col-span-2">
          <span className="dashboard-icon bg-violet-500/10 text-violet-600"><RotateCcw size={20} /></span>
          <span className="text-left"><strong>Revalidate Featured News</strong><small>Mark the featured section stale and refresh the homepage path.</small></span>
        </button>
      </div>
      {isPending && <p className="text-sm text-[var(--muted)]">Updating cache...</p>}
      {message && <p role="status" className="rounded-xl border border-[var(--line)] bg-[var(--soft)] p-4 text-sm font-medium">{message}</p>}
    </div>
  );
}

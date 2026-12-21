import { Clock3 } from "lucide-react";

export function CacheTimestamp({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-[var(--muted)]">
      <Clock3 size={12} /> Cached at {new Date(value).toLocaleString()}
    </span>
  );
}

export const NEWS_TAG = "news";
export const NEWS_LIST_TAG = "news-list";
export const FEATURED_NEWS_TAG = "featured-news";

export const CACHE_PROFILES = {
  news: {
    stale: 60,
    revalidate: 300,
    expire: 3600,
  },
  featured: {
    stale: 30,
    revalidate: 120,
    expire: 900,
  },
} as const;

export const CATEGORY_COLORS = [
  "bg-rose-500",
  "bg-sky-500",
  "bg-amber-500",
  "bg-violet-500",
  "bg-emerald-500",
  "bg-orange-500",
];

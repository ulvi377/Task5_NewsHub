import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import type { CachedNewsResult, NewsPost, NewsResponse } from "@/types/news";
import {
  CACHE_PROFILES,
  FEATURED_NEWS_TAG,
  NEWS_LIST_TAG,
  NEWS_TAG,
} from "@/lib/constants";

const API_URL = process.env.NEWS_API_URL ?? "https://dummyjson.com";

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`News API request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

// Function-level cache: the API response is cached independently of the page.
export async function getCachedNews(): Promise<CachedNewsResult<NewsPost[]>> {
  "use cache";
  cacheLife(CACHE_PROFILES.news);
  cacheTag(NEWS_TAG, NEWS_LIST_TAG);

  const response = await request<NewsResponse>("/posts?limit=30");
  return {
    data: response.posts,
    generatedAt: new Date().toISOString(),
  };
}

export async function getCachedNewsById(
  id: number,
): Promise<CachedNewsResult<NewsPost | null>> {
  "use cache";
  cacheLife(CACHE_PROFILES.news);
  cacheTag(NEWS_TAG, `news-${id}`);

  try {
    const post = await request<NewsPost>(`/posts/${id}`);
    return { data: post, generatedAt: new Date().toISOString() };
  } catch {
    return { data: null, generatedAt: new Date().toISOString() };
  }
}

export async function getCachedFeaturedNews(): Promise<
  CachedNewsResult<NewsPost[]>
> {
  "use cache";
  cacheLife(CACHE_PROFILES.featured);
  cacheTag(NEWS_TAG, FEATURED_NEWS_TAG);

  const response = await request<NewsResponse>("/posts?limit=6&skip=5");
  return {
    data: response.posts,
    generatedAt: new Date().toISOString(),
  };
}

// Dynamic route data: intentionally not cached.
export async function getLiveNews(): Promise<NewsPost[]> {
  const response = await fetch(`${API_URL}/posts?limit=8&skip=10`, {
    cache: "no-store",
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error("Live feed is temporarily unavailable.");
  }

  const data = (await response.json()) as NewsResponse;
  return data.posts;
}

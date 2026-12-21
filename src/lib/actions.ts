"use server";

import { revalidatePath, revalidateTag, updateTag } from "next/cache";
import {
  FEATURED_NEWS_TAG,
  NEWS_LIST_TAG,
  NEWS_TAG,
} from "@/lib/constants";

export async function invalidateAllNews() {
  revalidateTag(NEWS_TAG, "max");
  revalidateTag(NEWS_LIST_TAG, "max");
  revalidateTag(FEATURED_NEWS_TAG, "max");
  revalidatePath("/");
  revalidatePath("/news");
  revalidatePath("/categories");
  return { message: "All news cache entries have been marked stale." };
}

export async function invalidateSelectedNews(id: number) {
  if (!Number.isInteger(id) || id < 1) {
    throw new Error("Please enter a valid news ID.");
  }

  // updateTag expires the selected entry immediately in a Server Action.
  updateTag(`news-${id}`);
  revalidatePath(`/news/${id}`);
  return { message: `News #${id} has been updated immediately.` };
}

export async function revalidateFeaturedNews() {
  revalidateTag(FEATURED_NEWS_TAG, "max");
  revalidatePath("/");
  return { message: "Featured news has been marked stale." };
}

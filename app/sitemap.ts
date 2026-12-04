
import type { MetadataRoute } from "next";
import { SITE } from "@/lib/config";
import { CATEGORIES } from "@/lib/categories";
import { getStats, getTop, PAGE_SIZE } from "@/lib/db";

export const revalidate = 600;

const MAX_SITEMAP_URLS = 50_000;
const MAX_ALL_PAGES = 1_000;
const FETCH_BATCH_SIZE = 10;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE.url;

  const staticPaths = [
    "",
    "/today",
    "/daily",
    "/deals",
    "/categories",
    "/about",
    "/stats",
    "/rules",
    "/faq",
    "/terms",
    "/privacy",
    "/backlinks",
  ];

  const staticEntries: MetadataRoute.Sitemap = staticPaths.map((path) => ({
    url: `${base}${path || "/"}`,
    changeFrequency:
      path === "" || path === "/today" || path === "/deals"
        ? "hourly"
        : "weekly",
    priority: path === "" ? 1.0 : 0.8,
  }));

  const categoryEntries: MetadataRoute.Sitemap = CATEGORIES.map((category) => ({
    url: `${base}/category/${encodeURIComponent(category.slug)}`,
    changeFrequency: "daily",
    priority: 0.7,
  }));

  const stats = await getStats();
  const totalListings = Math.max(0, Math.floor(stats.listings || 0));

  // /all/1 redirects to the homepage, so only include pages from /all/2.
  const totalAllPages = Math.min(
    Math.ceil(totalListings / PAGE_SIZE),
    MAX_ALL_PAGES
  );

  const allPageEntries: MetadataRoute.Sitemap = Array.from(
    { length: Math.max(0, totalAllPages - 1) },
    (_, index) => {
      const page = index + 2;

      return {
        url: `${base}/all/${page}`,
        changeFrequency: "hourly" as const,
        priority: 0.6,
      };
    }
  );

  // Keep the generated sitemap within the 50,000 URL protocol limit.
  const reservedUrls =
    staticEntries.length + categoryEntries.length + allPageEntries.length;

  const maxProductEntries = Math.max(
    0,
    MAX_SITEMAP_URLS - reservedUrls
  );

  const productCount = Math.min(totalListings, maxProductEntries);
  const productPageCount = Math.ceil(productCount / PAGE_SIZE);

  // Fetch product listings in small batches instead of requesting
  // only the first 500 records.
  const listingPages: Awaited<ReturnType<typeof getTop>>[] = [];

  for (
    let startPage = 1;
    startPage <= productPageCount;
    startPage += FETCH_BATCH_SIZE
  ) {
    const batchSize = Math.min(
      FETCH_BATCH_SIZE,
      productPageCount - startPage + 1
    );

    const batch = await Promise.all(
      Array.from({ length: batchSize }, (_, index) =>
        getTop({
          page: startPage + index,
          limit: PAGE_SIZE,
        })
      )
    );

    listingPages.push(...batch);
  }

  const listings = listingPages.flat().slice(0, productCount);

  const productEntries: MetadataRoute.Sitemap = listings
    .filter((listing) => Boolean(listing.slug))
    .map((listing) => {
      const rawDate = listing.updated_at || listing.created_at;
      const parsedDate = rawDate ? new Date(rawDate) : null;

      const lastModified =
        parsedDate && !Number.isNaN(parsedDate.getTime())
          ? parsedDate
          : undefined;

      return {
        url: `${base}/product/${encodeURIComponent(listing.slug)}`,
        ...(lastModified ? { lastModified } : {}),
        changeFrequency: "daily" as const,
        priority: 0.7,
      };
    });

  // Prevent duplicate URLs from appearing in the sitemap.
  const entries = [
    ...staticEntries,
    ...categoryEntries,
    ...allPageEntries,
    ...productEntries,
  ];

  return Array.from(
    new Map(entries.map((entry) => [entry.url, entry])).values()
  );
}

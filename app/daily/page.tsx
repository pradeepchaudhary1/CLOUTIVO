
import DailyClient, { type DailyEntry } from "@/components/DailyClient";
import { getDailyArchive, getTop, PAGE_SIZE } from "@/lib/db";

export const revalidate = 30;

export default async function DailyPage() {
  const [rows, liveListings] = await Promise.all([
    getDailyArchive(),
    getTop({ limit: PAGE_SIZE }),
  ]);

  const initialRows: DailyEntry[] = rows.map((item) => {
    const r = item as unknown as Record<string, unknown>;

    return {
      day: String(r.day ?? ""),
      day_rank: typeof r.day_rank === "number" ? r.day_rank : undefined,
      rank: typeof r.rank === "number" ? r.rank : undefined,
      slug: String(r.slug ?? ""),
      title: String(r.title ?? ""),
      host: String(r.host ?? ""),
      category: String(r.category ?? ""),
      day_cents: Number(r.day_cents ?? 0),
      clicks: typeof r.clicks === "number" ? r.clicks : undefined,
    };
  });

  return (
    <DailyClient
      initialRows={initialRows}
      liveRows={liveListings}
    />
  );
}

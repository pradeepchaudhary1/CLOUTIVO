import TodayClient from "@/components/TodayClient";
import { getToday, PAGE_SIZE } from "@/lib/db";
import type { DealItem } from "@/lib/mock-data";

export const revalidate = 30;

export default async function TodayPage() {
  const rows = await getToday(PAGE_SIZE);
  const initialDeals: DealItem[] = rows.map((item, idx) => {
    const r = item as unknown as Record<string, unknown>;
    const totalUsd = Math.round(Number(r.total_cents ?? r.day_cents ?? 0) / 100);
    const rank = Number(r.day_rank ?? r.rank ?? idx + 1);
    return {
      id: String(r.slug ?? idx),
      rank,
      title: String(r.title ?? ""),
      description: String(r.tagline ?? ""),
      url: `/go/${encodeURIComponent(String(r.slug ?? ""))}`,
      displayUrl: String(r.host ?? ""),
      totalPaid: totalUsd,
      nextBidPrice: rank === 1 ? Math.max(10, totalUsd + 5) : totalUsd + 1,
      category: String(r.category ?? "Other"),
      discount: String(r.discount ?? ""),
      couponCode: String(r.coupon_code ?? ""),
      clicks: Number(r.clicks ?? r.click_count ?? 0),
      timeAgo: "Today (UTC)",
    };
  });

  return <TodayClient initialDeals={initialDeals} />;
}
import DealsClient from "@/components/DealsClient";
import { getDeals, PAGE_SIZE } from "@/lib/db";
import type { DealItem } from "@/lib/mock-data";

export const revalidate = 30;

export default async function DealsPage() {
  const rows = await getDeals(PAGE_SIZE);
  const initialDeals: DealItem[] = rows.map((item, idx) => {
    const r = item as unknown as Record<string, unknown>;
    const totalUsd = Math.round(Number(r.total_cents ?? 0) / 100);
    const rank = Number(r.rank ?? idx + 1);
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
      timeAgo: "Verified Deal",
    };
  });

  return <DealsClient initialDeals={initialDeals} />;
}
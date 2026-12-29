"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/layout/Navbar";
import HeroClaimBar from "@/components/deals/HeroClaimBar";
import CountdownTimer from "@/components/deals/CountdownTimer";
import DealCard from "@/components/deals/DealCard";
import LiveActivitySidebar from "@/components/deals/LiveActivitySidebar";
import ClaimModal from "@/components/deals/ClaimModal";
import Footer from "@/components/layout/Footer";
import { FAQS } from "@/lib/faq";
import { DealItem } from "@/lib/mock-data";
import { CATEGORIES } from "@/lib/categories";

interface HomeClientProps {
  initialDeals: DealItem[];
  initialStats: { listings: number; totalUsd: number; clicks: number };
  initialTopBidUsd: number;
}

export default function HomeClient({ initialDeals, initialStats, initialTopBidUsd }: HomeClientProps) {
  const [currency, setCurrency] = useState<"USD" | "INR">("USD");
  const [activeBoard, setActiveBoard] = useState<"all-time" | "rising" | "deals" | "today">("all-time");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [deals, setDeals] = useState<DealItem[]>(initialDeals);
  const [liveStats, setLiveStats] = useState(initialStats);
  const [topBidUsd, setTopBidUsd] = useState(initialTopBidUsd);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetDeal, setTargetDeal] = useState<DealItem | null>(null);
  const [prefilledData, setPrefilledData] = useState<{ url?: string; category?: string; amount?: number }>({});

  useEffect(() => {
    let cancelled = false;
    const boardParam = activeBoard === "today" ? "today" : activeBoard === "deals" ? "deals" : "all-time";
    fetch(`/api/board?board=${boardParam}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled || !data?.ok) return;
        if (data.firstPriceCents) setTopBidUsd(Math.round(data.firstPriceCents / 100));
        if (data.stats) {
          setLiveStats({
            listings: data.stats.listings ?? 0,
            totalUsd: Math.round((data.stats.total_cents ?? 0) / 100),
            clicks: data.stats.clicks ?? 0,
          });
        }
        if (Array.isArray(data.listings)) {
          setDeals(
            data.listings.map((item: Record<string, unknown>, idx: number) => {
              const totalUsd = Math.round(Number(item.total_cents ?? 0) / 100);
              const rank = Number(item.rank ?? item.day_rank ?? idx + 1);
              return {
                id: String(item.slug ?? item.id ?? idx + 1),
                rank,
                title: String(item.title ?? ""),
                description: String(item.tagline ?? ""),
                url: `/go/${encodeURIComponent(String(item.slug ?? ""))}`,
                displayUrl: String(item.host ?? ""),
                totalPaid: totalUsd,
                nextBidPrice: rank === 1 ? Math.max(10, totalUsd + 5) : totalUsd + 1,
                category: String(item.category ?? "Other"),
                discount: String(item.discount ?? ""),
                couponCode: String(item.coupon_code ?? ""),
                clicks: Number(item.clicks ?? 0),
                timeAgo: "Verified",
              };
            })
          );
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [activeBoard]);

  const filteredDeals = deals.filter((d) => {
  if (selectedCategory !== "All") {
    const categoryValue = d.category.toLowerCase();

    const dealCategory =
      CATEGORIES.find(
        (cat) =>
          cat.slug === categoryValue ||
          cat.name.toLowerCase() === categoryValue
      )?.slug ?? categoryValue;

    if (dealCategory !== selectedCategory) return false;
  }

  if (activeBoard === "deals") return Boolean(d.discount);
  return true;
});

  const handleClaim = (deal?: DealItem) => {
    setTargetDeal(deal || null);
    setPrefilledData({ url: "", category: deal ? deal.category : "SaaS & Web Apps", amount: deal ? deal.nextBidPrice : topBidUsd });
    setIsModalOpen(true);
  };

  const handleInstantClaim = (url: string, category: string, amount: number) => {
    setTargetDeal(null);
    setPrefilledData({ url, category, amount: currency === "INR" ? Math.round(amount / 88) : amount });
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#000000] text-neutral-100 antialiased selection:bg-neutral-800">
      <Navbar currency={currency} setCurrency={setCurrency} onOpenClaim={() => handleClaim()} />
      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-4">
        <HeroClaimBar currency={currency} topBidPrice={deals[0]?.nextBidPrice || topBidUsd} onInstantClaim={handleInstantClaim} />

        <div className="mt-6 flex justify-center">
          <div className="flex items-center gap-1 rounded-full border border-neutral-800 bg-[#0c0c0c] p-1 text-xs flex-wrap justify-center">
            {[
              { id: "all-time", label: "All-time" },
              { id: "rising", label: "Rising Stars" },
              { id: "deals", label: "Black Friday Deals" },
              { id: "today", label: "Today (UTC)" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveBoard(tab.id as "all-time" | "rising" | "deals" | "today")}
                className={`rounded-full px-3.5 py-1.5 font-medium transition ${
                  activeBoard === tab.id ? "bg-white text-black font-bold shadow" : "text-neutral-400 hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {activeBoard === "deals" && <CountdownTimer />}

        <div className="mt-6 flex items-center gap-2 overflow-x-auto py-2 border-b border-neutral-900 no-scrollbar">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              selectedCategory === "All"
                ? "bg-neutral-800 text-white font-semibold"
                : "bg-neutral-950 text-neutral-400 hover:text-neutral-200 border border-neutral-800/80"
            }`}
          >
            All
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                selectedCategory === cat.slug
                  ? "bg-neutral-800 text-white font-semibold"
                  : "bg-neutral-950 text-neutral-400 hover:text-neutral-200 border border-neutral-800/80"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-8 space-y-3">
            {filteredDeals.length === 0 ? (
              <div className="rounded-xl border border-neutral-800 bg-[#0a0a0a] p-8 text-center text-xs text-neutral-400">
                No listings in this view yet. Click &ldquo;Claim #1&rdquo; to list first!
              </div>
            ) : (
              filteredDeals.map((deal) => (
                <DealCard key={deal.id} deal={deal} currency={currency} onClaim={handleClaim} />
              ))
            )}
          </section>
          <aside className="lg:col-span-4 lg:sticky lg:top-20 h-fit space-y-4">
            <LiveActivitySidebar />
          </aside>
        </div>

        <section className="mt-16 border-t border-neutral-900 pt-10 pb-8 text-center">
          <p className="text-xs uppercase tracking-widest text-neutral-500 font-bold">Verified Live Platform Stats</p>
          <div className="mt-6 grid grid-cols-3 gap-4 max-w-xl mx-auto">
            <div className="rounded-xl border border-neutral-900 bg-neutral-950/60 p-4">
              <div className="font-mono text-2xl font-black text-white">{liveStats.clicks.toLocaleString()}</div>
              <div className="text-[11px] text-neutral-500 mt-1">Outbound Clicks</div>
            </div>
            <div className="rounded-xl border border-neutral-900 bg-neutral-950/60 p-4">
              <div className="font-mono text-2xl font-black text-emerald-400">${liveStats.totalUsd.toLocaleString()}</div>
              <div className="text-[11px] text-neutral-500 mt-1">Total Paid Volume</div>
            </div>
            <div className="rounded-xl border border-neutral-900 bg-neutral-950/60 p-4">
              <div className="font-mono text-2xl font-black text-white">{liveStats.listings}</div>
              <div className="text-[11px] text-neutral-500 mt-1">Listed Products</div>
            </div>
          </div>
        </section>
                <section className="mt-16 border-t border-neutral-900 pt-10 pb-8">
          <div className="mx-auto max-w-3xl">
            <div className="text-center mb-8">
              <p className="text-xs uppercase tracking-widest text-emerald-400 font-bold">
                Common Questions
              </p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-black text-white">
                Frequently Asked Questions
              </h2>
              <p className="mt-2 text-sm text-neutral-400">
                Everything you need to know about CLOUTIVO rankings, pricing and deals.
              </p>
            </div>

            <div className="space-y-3">
              {FAQS.map((faq, idx) => (
                <details
                  key={faq.q}
                  open={idx === 0}
                  className="group rounded-xl border border-neutral-800 bg-[#0a0a0a] p-4"
                >
                  <summary className="cursor-pointer list-none font-semibold text-sm text-neutral-100">
                    <span className="flex items-center justify-between gap-4">
                      {faq.q}
                      <span className="text-emerald-400 group-open:rotate-180 transition-transform">
                        ↓
                      </span>
                    </span>
                  </summary>
                  <p className="mt-3 border-t border-neutral-900 pt-3 text-sm leading-relaxed text-neutral-400">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>

            <div className="mt-6 text-center">
              <a
                href="/faq"
                className="text-sm font-semibold text-emerald-400 hover:text-emerald-300"
              >
                View all FAQ details →
              </a>
            </div>
          </div>
        </section>
      </main>

      <ClaimModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        targetDeal={targetDeal}
        initialUrl={prefilledData.url}
        initialCategory={prefilledData.category}
        initialAmount={prefilledData.amount}
        currency={currency}
      />
            <section className="mx-auto max-w-5xl px-4 sm:px-6 pb-12 pt-4 space-y-4 text-sm leading-relaxed text-neutral-400">
                <h2 className="text-lg font-bold text-white">What is CLOUTIVO?</h2>
        <p>
          CLOUTIVO is a public pay-to-rank startup leaderboard and SaaS deals board where founders list AI tools, web
          apps, agencies, and digital products. Rankings are ordered transparently by verified spend starting at $10,
          with dedicated product pages, coupon codes, instant UPI/card checkout, and real-time click tracking.
        </p>

        <h3 className="text-base font-bold text-white pt-2">CLOUTIVO vs Traditional Directories vs Paid Ads</h3>
        <div className="overflow-x-auto rounded-xl border border-neutral-800 bg-[#0a0a0a]">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-neutral-800 text-neutral-200">
                <th className="px-4 py-3 font-semibold">Feature</th>
                <th className="px-4 py-3 font-semibold text-emerald-400">CLOUTIVO</th>
                <th className="px-4 py-3 font-semibold">Traditional Directory</th>
                <th className="px-4 py-3 font-semibold">Paid Search Ads</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-900 text-neutral-400">
              <tr>
                <td className="px-4 py-2.5 text-neutral-200 font-medium">Ranking Rule</td>
                <td className="px-4 py-2.5">Public verified spend</td>
                <td className="px-4 py-2.5">Manual editorial queue</td>
                <td className="px-4 py-2.5">Hidden CPC auction</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-neutral-200 font-medium">Starting Cost</td>
                <td className="px-4 py-2.5">$10 one-time</td>
                <td className="px-4 py-2.5">Free to $99+ wait</td>
                <td className="px-4 py-2.5">Ongoing daily budget</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-neutral-200 font-medium">Go-Live Speed</td>
                <td className="px-4 py-2.5">Instant after checkout</td>
                <td className="px-4 py-2.5">Days to weeks</td>
                <td className="px-4 py-2.5">Ad review required</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-neutral-200 font-medium">Deals & Coupons</td>
                <td className="px-4 py-2.5">Built-in promo codes</td>
                <td className="px-4 py-2.5">Rarely supported</td>
                <td className="px-4 py-2.5">Text extensions only</td>
              </tr>
              <tr>
                <td className="px-4 py-2.5 text-neutral-200 font-medium">Click Tracking</td>
                <td className="px-4 py-2.5">Live public count</td>
                <td className="px-4 py-2.5">Usually unavailable</td>
                <td className="px-4 py-2.5">Private dashboard</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 className="text-lg font-bold text-white pt-2">How the CLOUTIVO startup leaderboard works</h2>
        <p>
          CLOUTIVO is a public pay-to-rank leaderboard for startups, SaaS apps, AI tools, agencies, and creators. Rank is
          decided by verified spend: new listings start at $10, taking #1 requires paying at least $5 more than the
          current #1, and every other rank requires $1 above the listing you want to pass. You can raise your rank
          later and only pay the difference.
        </p>
        <p>
          Founders and makers can include verified promo codes, product taglines, and category tags across AI agents,
          SaaS web apps, developer tools, marketing platforms, design studios, and e-commerce stores. Payments settle
          instantly via Razorpay UPI, cards, or Stripe, and your listing goes live on the board within seconds.
        </p>
        <p>
          Visitors can filter startups by category, inspect individual product profiles, copy active founder discounts,
          and explore both the live 24-hour UTC leaderboard and historical daily snapshots. Every click is tracked in
          real time so teams can measure referral traffic directly from their CLOUTIVO listing.
        </p>
        <p>
          Every listing gets its own profile page and a tracked outbound link marked as sponsored, so you are buying
          transparent visibility and referral traffic. Read the{" "}
          <a href="/rules" className="text-emerald-400 hover:underline">ranking rules</a>, check the{" "}
          <a href="/faq" className="text-emerald-400 hover:underline">FAQ</a>, or explore live{" "}
          <a href="/stats" className="text-emerald-400 hover:underline">leaderboard stats</a>.
        </p>
      </section>
      <Footer />
    </div>
  );
}

"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
import { Calendar, Trophy } from "lucide-react";
import type { Listing } from "@/lib/types";

export interface DailyEntry {
  day: string;
  day_rank?: number;
  rank?: number;
  slug: string;
  title: string;
  host: string;
  category: string;
  day_cents: number;
  clicks?: number;
}

export default function DailyClient({
  initialRows,
  liveRows,
}: {
  initialRows: DailyEntry[];
  liveRows: Listing[];
}) {
  const [currency, setCurrency] = useState<"USD" | "INR">("USD");
  const symbol = currency === "INR" ? "₹" : "$";
  const mult = currency === "INR" ? 88 : 1;

  const grouped = initialRows.reduce<Record<string, DailyEntry[]>>((acc, r) => {
    acc[r.day] = acc[r.day] || [];
    acc[r.day].push(r);
    return acc;
  }, {});

  const todayStr = new Date().toISOString().slice(0, 10);

  return (
    <div className="min-h-screen bg-[#000000] text-neutral-100 selection:bg-neutral-800">
      <Navbar currency={currency} setCurrency={setCurrency} onOpenClaim={() => {}} />

      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="border-b border-neutral-900 pb-6 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
            <Calendar className="w-3.5 h-3.5" />
            <span>Live Listings & 24-Hour Daily Spend History (UTC)</span>
          </div>

          <h1 className="mt-1 text-3xl sm:text-4xl font-black text-white">
            Daily Startup, SaaS &amp; AI Tools Spending Leaderboard
          </h1>

          <p className="mt-2 text-sm text-neutral-400 max-w-xl">
            Current live listings mirror the homepage rankings and amounts.
            Historical sections show the actual amount spent during each UTC day.
          </p>
        </div>

        <section className="mb-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h2 className="text-xl font-bold text-white">
                Current Live Listings
              </h2>
              <p className="text-xs text-neutral-500 mt-1">
                Same products, rankings and current amounts as the homepage
              </p>
            </div>

            <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-400">
              Live
            </span>
          </div>

          {liveRows.length === 0 ? (
            <div className="rounded-2xl border border-neutral-800 bg-[#0a0a0a] p-8 text-center text-sm text-neutral-400">
              No live listings available yet.
            </div>
          ) : (
            <div className="rounded-2xl border border-emerald-500/30 bg-[#0a0a0a] p-4 divide-y divide-neutral-900">
              {liveRows.map((item, idx) => (
                <div
                  key={item.slug}
                  className="py-3 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-neutral-900 font-mono text-xs font-bold text-neutral-300">
                      #{item.rank ?? idx + 1}
                    </span>

                    <div className="min-w-0">
                      <Link
                        href={`/product/${encodeURIComponent(item.slug)}`}
                        className="font-semibold text-sm text-neutral-100 hover:underline"
                      >
                        {item.title}
                      </Link>

                      <div className="text-xs text-neutral-500">
                        {item.host} · {item.category}
                      </div>
                    </div>
                  </div>

                  <div
                    title="Current listing amount, same as homepage"
                    className="font-mono font-bold text-emerald-400 text-sm shrink-0"
                  >
                    {symbol}
                    {Math.round((Number(item.total_cents ?? 0) / 100) * mult).toLocaleString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section>
          <div className="mb-4">
            <h2 className="text-xl font-bold text-white">
              Daily Spend History
            </h2>
            <p className="text-xs text-neutral-500 mt-1">
              Historical spending recorded separately for each UTC day
            </p>
          </div>

          {Object.keys(grouped).length === 0 ? (
            <div className="rounded-2xl border border-neutral-800 bg-[#0a0a0a] p-10 text-center text-sm text-neutral-400">
              No historical paid days recorded in Supabase yet.
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(grouped).map(([day, items]) => {
                const isLive = day === todayStr;
                const winner = items[0];

                return (
                  <div
                    key={day}
                    className={`rounded-2xl border ${
                      isLive
                        ? "border-emerald-500/40 bg-[#0a0a0a]"
                        : "border-neutral-800/80 bg-[#0a0a0a]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between p-5 border-b border-neutral-800/60 gap-3">
                      <div className="flex items-center gap-3">
                        <div className="font-bold text-base text-white">
                          {day}
                        </div>

                        {isLive ? (
                          <span className="rounded-full bg-emerald-500/20 border border-emerald-500/30 px-2.5 py-0.5 text-xs font-semibold text-emerald-400">
                            Live Now
                          </span>
                        ) : (
                          <span className="rounded-full bg-neutral-900 px-2.5 py-0.5 text-xs text-neutral-400 font-mono">
                            Archived
                          </span>
                        )}
                      </div>

                      {winner && (
                        <div className="flex items-center gap-1.5 text-xs text-amber-400 font-mono">
                          <Trophy className="w-3.5 h-3.5" />
                          <span>
                            #1 {winner.title} · Daily spend: {symbol}
                            {Math.round(
                              (winner.day_cents / 100) * mult
                            ).toLocaleString()}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-4 divide-y divide-neutral-900">
                      {items.map((item, idx) => (
                        <div
                          key={`${day}-${item.slug}`}
                          className="py-3 flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3">
                            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-neutral-900 font-mono text-xs font-bold text-neutral-300">
                              #{item.day_rank ?? item.rank ?? idx + 1}
                            </span>

                            <div>
                              <Link
                                href={`/product/${encodeURIComponent(item.slug)}`}
                                className="font-semibold text-sm text-neutral-100 hover:underline"
                              >
                                {item.title}
                              </Link>

                              <div className="text-xs text-neutral-500">
                                {item.host} · {item.category}
                                {typeof item.clicks === "number"
                                  ? ` · ${item.clicks} clicks`
                                  : ""}
                              </div>
                            </div>
                          </div>

                          <div
                            title="Daily spend on this listing during this UTC day"
                            className="font-mono font-bold text-emerald-400 text-sm"
                          >
                            {symbol}
                            {Math.round(
                              (item.day_cents / 100) * mult
                            ).toLocaleString()}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  );
}

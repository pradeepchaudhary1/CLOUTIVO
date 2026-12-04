"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CountdownTimer from "@/components/deals/CountdownTimer";
import DealCard from "@/components/deals/DealCard";
import ClaimModal from "@/components/deals/ClaimModal";
import { DealItem } from "@/lib/mock-data";
import { Tag } from "lucide-react";

export default function DealsClient({ initialDeals }: { initialDeals: DealItem[] }) {
  const [currency, setCurrency] = useState<"USD" | "INR">("USD");
  const [deals] = useState<DealItem[]>(initialDeals);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [targetDeal, setTargetDeal] = useState<DealItem | null>(null);

  return (
    <div className="min-h-screen bg-[#000000] text-neutral-100 selection:bg-neutral-800">
      <Navbar currency={currency} setCurrency={setCurrency} onOpenClaim={() => { setTargetDeal(null); setIsModalOpen(true); }} />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <div className="border-b border-neutral-900 pb-6 mb-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase tracking-widest mb-1">
            <Tag className="w-3.5 h-3.5" />
            <span>Black Friday &amp; Cyber Deals Showcase</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white">Startup Deals &amp; Promo Codes</h1>
          <p className="mt-2 text-sm text-neutral-400">
            Active discounts and lifetime deals ranked by verified spend.
          </p>
        </div>

        <CountdownTimer />

        {deals.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-neutral-800 bg-[#0a0a0a] p-10 text-center">
            <p className="text-sm text-neutral-300 font-semibold">No deals listed yet.</p>
            <button onClick={() => setIsModalOpen(true)} className="mt-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-5 py-2.5 text-xs font-bold text-black">
              Add First Deal
            </button>
          </div>
        ) : (
          <div className="mt-6 space-y-3">
            {deals.map((deal) => (
              <DealCard key={deal.id} deal={deal} currency={currency} onClaim={(d) => { setTargetDeal(d); setIsModalOpen(true); }} />
            ))}
          </div>
        )}
      </main>
      <Footer />
      <ClaimModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} targetDeal={targetDeal} currency={currency} />
    </div>
  );
}
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles, DollarSign, IndianRupee, Menu, X } from "lucide-react";

interface NavbarProps {
  currency: "USD" | "INR";
  setCurrency: (c: "USD" | "INR") => void;
  onOpenClaim: () => void;
}

export default function Navbar({ currency, setCurrency, onOpenClaim }: NavbarProps) {
  const pathname = usePathname();
  const [online, setOnline] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let sid = sessionStorage.getItem("cloutivo_sid");
    if (!sid) {
      sid = `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
      sessionStorage.setItem("cloutivo_sid", sid);
    }

    const ping = () => {
      fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: sid,
          path: pathname,
          referrer: document.referrer && !document.referrer.includes(window.location.host) ? document.referrer : "",
        }),
      })
        .then((r) => r.json())
        .then((d) => { if (d?.ok) setOnline(d.online); })
        .catch(() => {});
    };

    ping();
    const timer = setInterval(ping, 45_000);
    return () => clearInterval(timer);
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { label: "Today", href: "/today" },
    { label: "Daily", href: "/daily" },
    { label: "Deals", href: "/deals" },
    { label: "Categories", href: "/categories" },
    { label: "About", href: "/about" },
  ];

  const mobileLinks = [
    { label: "Home (Leaderboard)", href: "/" },
    { label: "Today", href: "/today" },
    { label: "Daily Archive", href: "/daily" },
    { label: "Deals & Coupons", href: "/deals" },
    { label: "Categories", href: "/categories" },
    { label: "Live Stats", href: "/stats" },
    { label: "About", href: "/about" },
    { label: "FAQ", href: "/faq" },
    { label: "Rules", href: "/rules" },
    { label: "Backlink Booster", href: "/backlinks" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-900 bg-[#000000]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:px-6">
        <div className="flex items-center gap-3 min-w-0">
          <Link href="/" className="flex items-center gap-2 shrink-0 group">
            <img src="/logo.png" alt="CLOUTIVO Logo" className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg object-contain" />
            <span className="font-mono text-base sm:text-lg font-extrabold tracking-tight text-white">CLOUTIVO</span>
          </Link>

          <Link href="/stats" className="hidden md:flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950 px-3 py-1 text-xs text-neutral-400 hover:border-neutral-700">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
            </span>
            <span className="font-medium text-neutral-200">{online === null ? "Live" : `${online} online`}</span>
          </Link>
        </div>

        <nav className="hidden sm:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link key={link.href} href={link.href} className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${isActive ? "bg-neutral-800 text-white font-semibold" : "text-neutral-400 hover:text-neutral-100 hover:bg-neutral-900"}`}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          <div className="flex items-center rounded-lg border border-neutral-800 bg-neutral-950 p-0.5 text-[11px] sm:text-xs">
            <button type="button" onClick={() => setCurrency("USD")} className={`flex items-center gap-0.5 rounded-md px-1.5 sm:px-2 py-1 transition ${currency === "USD" ? "bg-neutral-800 font-bold text-white shadow-sm" : "text-neutral-500 hover:text-neutral-300"}`}>
              <DollarSign className="w-3 h-3" /><span>USD</span>
            </button>
            <button type="button" onClick={() => setCurrency("INR")} className={`flex items-center gap-0.5 rounded-md px-1.5 sm:px-2 py-1 transition ${currency === "INR" ? "bg-neutral-800 font-bold text-emerald-400 shadow-sm" : "text-neutral-500 hover:text-neutral-300"}`}>
              <IndianRupee className="w-3 h-3" /><span>INR</span>
            </button>
          </div>
          <button type="button" onClick={onOpenClaim} className="whitespace-nowrap flex items-center gap-1 rounded-lg bg-white px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-bold text-black transition hover:bg-neutral-200 active:scale-95 shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" /><span>Claim #1</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="sm:hidden flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-950 text-neutral-200 hover:bg-neutral-900"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav aria-label="Mobile navigation" className="sm:hidden border-t border-neutral-900 bg-[#050505] px-4 py-3">
          <div className="mb-2 flex items-center justify-between text-[11px] text-neutral-400 px-1">
            <span>Browse CLOUTIVO</span>
            <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              {online === null ? "Live" : `${online} online`}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {mobileLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                    isActive
                      ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300 font-semibold"
                      : "border-neutral-800/80 bg-neutral-950 text-neutral-300 hover:bg-neutral-900 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
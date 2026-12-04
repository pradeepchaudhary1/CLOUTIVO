import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Live Platform Stats & Spend Data",
  description: "Real-time CLOUTIVO leaderboard metrics, active listings, visitor analytics, and category-wise spend distribution from Supabase.",
  alternates: { canonical: "/stats" },
  openGraph: {
    title: "Live Platform Stats & Spend Data",
    description: "Real-time CLOUTIVO leaderboard metrics, active listings, visitor analytics, and category-wise spend distribution from Supabase.",
    url: "/stats",
    siteName: "CLOUTIVO",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CLOUTIVO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Live Platform Stats & Spend Data",
    description: "Real-time CLOUTIVO leaderboard metrics, active listings, visitor analytics, and category-wise spend distribution from Supabase.",
    images: ["/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
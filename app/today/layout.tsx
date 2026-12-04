import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Today's Top Ranked Startups & Bids",
  description: "See today's active 24-hour UTC leaderboard rankings, live bid movements, and featured startup tools listed on CLOUTIVO.",
  alternates: { canonical: "/today" },
  openGraph: {
    title: "Today's Top Ranked Startups & Bids",
    description: "See today's active 24-hour UTC leaderboard rankings, live bid movements, and featured startup tools listed on CLOUTIVO.",
    url: "/today",
    siteName: "CLOUTIVO",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CLOUTIVO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Today's Top Ranked Startups & Bids",
    description: "See today's active 24-hour UTC leaderboard rankings, live bid movements, and featured startup tools listed on CLOUTIVO.",
    images: ["/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
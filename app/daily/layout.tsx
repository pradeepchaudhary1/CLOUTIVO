import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Daily Leaderboard Archive & History",
  description: "Explore CLOUTIVO's daily archive of top-ranked startups, historical #1 winners, and past 24-hour leaderboard snapshots.",
  alternates: { canonical: "/daily" },
  openGraph: {
    title: "Daily Leaderboard Archive & History",
    description: "Explore CLOUTIVO's daily archive of top-ranked startups, historical #1 winners, and past 24-hour leaderboard snapshots.",
    url: "/daily",
    siteName: "CLOUTIVO",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CLOUTIVO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Daily Leaderboard Archive & History",
    description: "Explore CLOUTIVO's daily archive of top-ranked startups, historical #1 winners, and past 24-hour leaderboard snapshots.",
    images: ["/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
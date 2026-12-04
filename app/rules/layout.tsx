import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Leaderboard Rules & Bid Increments",
  description: "Read CLOUTIVO's transparent ranking rules:  minimum listing, + to claim #1, + to pass any rank, and upgrade difference pricing.",
  alternates: { canonical: "/rules" },
  openGraph: {
    title: "Leaderboard Rules & Bid Increments",
    description: "Read CLOUTIVO's transparent ranking rules:  minimum listing, + to claim #1, + to pass any rank, and upgrade difference pricing.",
    url: "/rules",
    siteName: "CLOUTIVO",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CLOUTIVO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Leaderboard Rules & Bid Increments",
    description: "Read CLOUTIVO's transparent ranking rules:  minimum listing, + to claim #1, + to pass any rank, and upgrade difference pricing.",
    images: ["/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
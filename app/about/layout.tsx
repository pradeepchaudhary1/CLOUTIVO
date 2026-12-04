import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About CLOUTIVO Startup Leaderboard",
  description: "Learn how CLOUTIVO works: a transparent pay-to-rank startup leaderboard and deals board with instant UPI and card checkout.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About CLOUTIVO Startup Leaderboard",
    description: "Learn how CLOUTIVO works: a transparent pay-to-rank startup leaderboard and deals board with instant UPI and card checkout.",
    url: "/about",
    siteName: "CLOUTIVO",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CLOUTIVO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About CLOUTIVO Startup Leaderboard",
    description: "Learn how CLOUTIVO works: a transparent pay-to-rank startup leaderboard and deals board with instant UPI and card checkout.",
    images: ["/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
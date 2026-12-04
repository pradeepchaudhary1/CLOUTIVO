import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | CLOUTIVO",
  description: "Read the Terms of Service governing CLOUTIVO's pay-to-rank startup leaderboard, public listings, promo codes, and payment checkout.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms of Service | CLOUTIVO",
    description: "Read the Terms of Service governing CLOUTIVO's pay-to-rank startup leaderboard, public listings, promo codes, and payment checkout.",
    url: "/terms",
    siteName: "CLOUTIVO",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CLOUTIVO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service | CLOUTIVO",
    description: "Read the Terms of Service governing CLOUTIVO's pay-to-rank startup leaderboard, public listings, promo codes, and payment checkout.",
    images: ["/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
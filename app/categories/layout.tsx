import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Browse 13 Startup & AI Categories",
  description: "Explore startups, AI agents, SaaS apps, developer tools, and marketing platforms across 13 curated categories on CLOUTIVO.",
  alternates: { canonical: "/categories" },
  openGraph: {
    title: "Browse 13 Startup & AI Categories",
    description: "Explore startups, AI agents, SaaS apps, developer tools, and marketing platforms across 13 curated categories on CLOUTIVO.",
    url: "/categories",
    siteName: "CLOUTIVO",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CLOUTIVO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Browse 13 Startup & AI Categories",
    description: "Explore startups, AI agents, SaaS apps, developer tools, and marketing platforms across 13 curated categories on CLOUTIVO.",
    images: ["/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
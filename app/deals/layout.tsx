import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Startup Deals & Promo Codes",
  description: "Browse verified startup deals, founder promo codes, and exclusive SaaS and AI tool discounts ranked by spend on CLOUTIVO.",
  alternates: { canonical: "/deals" },
  openGraph: {
    title: "Startup Deals & Promo Codes",
    description: "Browse verified startup deals, founder promo codes, and exclusive SaaS and AI tool discounts ranked by spend on CLOUTIVO.",
    url: "/deals",
    siteName: "CLOUTIVO",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CLOUTIVO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Startup Deals & Promo Codes",
    description: "Browse verified startup deals, founder promo codes, and exclusive SaaS and AI tool discounts ranked by spend on CLOUTIVO.",
    images: ["/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
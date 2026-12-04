import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Manual Directory Submission Service",
  description: "Submit your startup to curated SaaS and startup directories with manual verification, transparent reporting, and structured profiles.",
  alternates: { canonical: "/backlinks" },
  openGraph: {
    title: "Manual Directory Submission Service",
    description: "Submit your startup to curated SaaS and startup directories with manual verification, transparent reporting, and structured profiles.",
    url: "/backlinks",
    siteName: "CLOUTIVO",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CLOUTIVO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Manual Directory Submission Service",
    description: "Submit your startup to curated SaaS and startup directories with manual verification, transparent reporting, and structured profiles.",
    images: ["/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
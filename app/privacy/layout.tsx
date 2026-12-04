import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | CLOUTIVO",
  description: "Read CLOUTIVO's Privacy Policy explaining how we handle listing details, payment verification, and privacy-first site analytics.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy | CLOUTIVO",
    description: "Read CLOUTIVO's Privacy Policy explaining how we handle listing details, payment verification, and privacy-first site analytics.",
    url: "/privacy",
    siteName: "CLOUTIVO",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "CLOUTIVO" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | CLOUTIVO",
    description: "Read CLOUTIVO's Privacy Policy explaining how we handle listing details, payment verification, and privacy-first site analytics.",
    images: ["/opengraph-image"],
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
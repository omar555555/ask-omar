import type { Metadata } from "next";
import "./globals.css";

const title = "Omar Alouche | Software, Data & AI Portfolio";
const description = "Explore Omar Alouche’s projects in software, data and applied AI, or ask Omar’s Consciousness about his work.";
// This must be the public Cloudflare URL. Social crawlers resolve relative
// Open Graph image paths against metadataBase, so an old preview domain makes
// LinkedIn fail to build a card for the deployed portfolio.
const portfolioUrl = "https://ask-omar-portfolio.omar-alouche-ai.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(portfolioUrl),
  title,
  description,
  openGraph: {
    type: "website",
    url: portfolioUrl,
    siteName: "Omar’s Consciousness — Portfolio",
    locale: "en_US",
    title,
    description,
    images: [
      {
        // The version query gives social crawlers a fresh asset after a prior
        // failed scrape, while width and height prevent them from guessing.
        url: "/omar-hero.png?v=20261118",
        width: 1058,
        height: 396,
        alt: "Omar Alouche’s portfolio cover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/omar-hero.png?v=20261118"],
  },
  alternates: {
    canonical: portfolioUrl,
  },
  icons: {
    icon: "/omar.png",
    shortcut: "/omar.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

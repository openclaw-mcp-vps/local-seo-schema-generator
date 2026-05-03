import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Local SEO Schema Generator – Auto-Generate JSON-LD Markup",
  description:
    "Crawl your business website and instantly generate optimized JSON-LD schema markup for hours, reviews, services, and local SEO."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="e0bf1477-3883-4b76-ad9d-2e166e89f3a0"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

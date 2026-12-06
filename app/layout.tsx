import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shree Radha Engineering | Industrial & Aluminium Roofing Solutions",
  description: "Aluminium roofing sheet installation, standing seam roofing systems and industrial roofing for airports, industrial buildings and large-scale infrastructure across India.",
  openGraph: {
    title: "Shree Radha Engineering — Industrial & Aluminium Roofing Solutions",
    description: "Aluminium & standing seam roofing for airports, industrial buildings and infrastructure across India.",
  },
};

export const viewport: Viewport = { themeColor: "#0a0b0d", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=Geist+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="is-loading">{children}</body>
    </html>
  );
}

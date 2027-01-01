import type { Metadata } from "next";
import localFont from "next/font/local";
import ReturnStrip from "@/components/portfolio/ReturnStrip";
import { site } from "@/data/site";
import "./globals.css";

// Polices libres (licence OFL), servies par le site.
const display = localFont({ src: "./fonts/BricolageGrotesque-latin.woff2", weight: "200 800", variable: "--font-display", display: "swap" });
const text = localFont({ src: "./fonts/Geist-Variable.woff2", weight: "100 900", variable: "--font-text", display: "swap" });

const shareImage = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.title };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: { type: "website", locale: "fr_FR", siteName: site.name, title: site.title, description: site.description, images: [shareImage] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [shareImage] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${display.variable} ${text.variable}`}>
      <body>
        <ReturnStrip />
        {children}
      </body>
    </html>
  );
}

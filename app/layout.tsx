import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import MotionProvider from "@/components/layout/MotionProvider";
import { site } from "@/data/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], axes: ["opsz"], variable: "--font-display", display: "swap" });

// Sous GitHub Pages, site.url contient déjà le sous-chemin du dépôt.
const shareImage = { url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}. ${site.signature}` };

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name }],
  alternates: { canonical: `${site.url}/` },
  openGraph: { type: "website", locale: "fr_FR", url: `${site.url}/`, siteName: site.name, title: site.title, description: site.description, images: [shareImage] },
  twitter: { card: "summary_large_image", title: site.title, description: site.description, images: [shareImage] },
};

export const viewport: Viewport = { themeColor: "#F4F1EA", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${display.variable} ${GeistSans.variable}`}>
      <body>
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a href="#contenu" className="button button-primary fixed left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0">
          Aller au contenu
        </a>
        <MotionProvider>
          <Header />
          <main id="contenu" tabIndex={-1} className="outline-none">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}

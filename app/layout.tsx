import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { asset } from "@/lib/asset";
import "./globals.css";

// Montserrat: the geometric sans that matches the BlueThink logotype.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-brand",
  display: "swap",
});

export const metadata: Metadata = {
  title: "BlueThink | Strategic Communications & Creative Production",
  description:
    "BlueThink is a Nairobi-based strategic communications and creative production house integrating public relations, digital communications, photography, film and aerial media.",
  icons: { icon: asset("/icon.png"), apple: asset("/icon.png") },
  openGraph: {
    title: "BlueThink — The Art of Limitless",
    description: "Strategic thinking. Creative excellence. Meaningful influence.",
    type: "website",
    images: [asset("/images/hero_nairobi_creative-1200.webp")],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f9fc" },
    { media: "(prefers-color-scheme: dark)", color: "#050b16" },
  ],
};

// Runs before paint so the saved theme never flashes.
const themeScript = `(function(){try{var t=localStorage.getItem('bt-theme');if(!t){t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='dark'}})();`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "BlueThink",
  slogan: "The Art of Limitless",
  description:
    "Strategic communications and creative production house integrating public relations, digital communications, photography, film and aerial media.",
  address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
  areaServed: "Africa",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

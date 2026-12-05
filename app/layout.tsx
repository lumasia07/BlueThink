import type { Metadata, Viewport } from "next";
import { Montserrat, Outfit } from "next/font/google";
import { asset } from "@/lib/asset";
import "./globals.css";

// Outfit: clean geometric UI/display face used across the site.
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

// Montserrat: matches the BlueThink logotype; used for the wordmark only.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-montserrat",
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
    { media: "(prefers-color-scheme: light)", color: "#e8f1f7" },
    { media: "(prefers-color-scheme: dark)", color: "#06090e" },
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
    <html lang="en" className={`${outfit.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="bg-page font-sans text-ink antialiased">{children}</body>
    </html>
  );
}

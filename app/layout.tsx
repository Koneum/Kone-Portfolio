import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteProvider } from "@/lib/site";
import Rail from "@/components/site/Rail";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://koneporfolio.vercel.app"),
  title: "Moussa Koné — Full-Stack Engineer & Founder",
  description:
    "Portfolio de Moussa Koné, ingénieur Full-Stack et fondateur d'Umbrella Dynastie à Bamako. Projets SaaS, IA & EdTech, mobile & e-commerce.",
  openGraph: {
    title: "Moussa Koné — Full-Stack Engineer & Founder",
    description:
      "Portfolio de Moussa Koné, ingénieur Full-Stack et fondateur d'Umbrella Dynastie à Bamako.",
    type: "website",
    locale: "fr_FR",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0D0E",
};

const themeInit = `(function(){try{var t=localStorage.getItem('theme');if(!t){t=window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark')}catch(e){document.documentElement.setAttribute('data-theme','dark')}})()`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Moussa Koné",
  jobTitle: "Full-Stack Engineer",
  email: "kone.moussa@umdynastie.net",
  telephone: "+22360782756",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bamako",
    addressCountry: "ML",
  },
  worksFor: { "@type": "Organization", name: "Umbrella Dynastie" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      data-theme="dark"
      className={`${playfair.variable} ${jakarta.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">
        <SiteProvider>
          <Rail />
          <div className="md:pl-16">{children}</div>
        </SiteProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Cursor } from "@/components/cursor";
import { Nav } from "@/components/nav";
import { ScrollProgress } from "@/components/scroll-progress";
import { content, site } from "@/lib/content";
import { LocaleProvider } from "@/lib/locale";

const meta = content.en.meta;

export const metadata: Metadata = {
  metadataBase: new URL("https://your-domain.com"),
  title: {
    default: meta.title,
    template: `%s — ${site.name}`,
  },
  description: meta.description,
  keywords: [
    "Asadbek Karimov",
    "full-stack developer",
    "frontend developer",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "Uzbekistan",
    "portfolio",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["uz_UZ"],
    url: "/",
    siteName: meta.title,
    title: meta.title,
    description: meta.description,
    images: [
      {
        url: "/images/og.jpg",
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.role.en}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#050506",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role.en,
  email: `mailto:${site.email}`,
  url: "https://your-domain.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sirdaryo",
    addressCountry: "UZ",
  },
  sameAs: [site.links.github, site.links.linkedin, site.links.telegram],
  knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "Python", "PHP"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@300..600&family=Space+Grotesk:wght@400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap"
        />
      </head>
      <body id="top">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <LocaleProvider>
          <ScrollProgress />
          <Cursor />
          <Nav />
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Cormorant_SC, Jost } from "next/font/google";
import "./globals.css";
import SiteChrome from "./components/SiteChrome";
import { SHARE_ALT, SHARE_IMAGE, SITE_URL } from "./lib/site";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const smallCaps = Cormorant_SC({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-sc",
  display: "swap",
});

const sans = Jost({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f8f2e4",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Diana Wallace — Poet",
    template: "%s · Diana Wallace",
  },
  description:
    "Diana Wallace is a poet. Author of The Poet Who Forgot Her Name, The Girl Who Grew Fangs, and Year of the Fire Horse, and host of the Expect Nothing podcast.",
  keywords: [
    "Diana Wallace",
    "Diana Wallace poet",
    "Diana Wallace author",
    "Diana Wallace books",
    "The Poet Who Forgot Her Name",
    "The Girl Who Grew Fangs",
    "Year of the Fire Horse",
    "Expect Nothing podcast",
    "poetry",
  ],
  alternates: { canonical: "/" },
  icons: {
    apple: [{ url: "/about/diana-profile-square-512.jpg", sizes: "512x512" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Diana Wallace",
    title: "Diana Wallace — Poet",
    description:
      "Poems for the woman who forgot her name, grew fangs, and walked through fire.",
    images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: SHARE_ALT }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@DianaWallace888",
    creator: "@DianaWallace888",
    title: "Diana Wallace — Poet",
    description:
      "Poems for the woman who forgot her name, grew fangs, and walked through fire.",
    images: [SHARE_IMAGE],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: "Diana Wallace",
    url: SITE_URL,
    sameAs: [
      "https://x.com/DianaWallace888",
      "https://www.amazon.com/stores/Diana-Wallace/author/B0DQ1LGG1K",
    ],
    jobTitle: "Poet",
    description:
      "Poet and author of The Poet Who Forgot Her Name, The Girl Who Grew Fangs, and Year of the Fire Horse. Host of the Expect Nothing podcast.",
    knowsAbout: ["Poetry", "Essays", "Spoken word"],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Diana Wallace",
    url: SITE_URL,
    description:
      "Poetry, essays, and audio by Diana Wallace.",
    author: { "@type": "Person", name: "Diana Wallace" },
  };

  return (
    <html lang="en" className={`${serif.variable} ${smallCaps.variable} ${sans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(website) }}
        />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}

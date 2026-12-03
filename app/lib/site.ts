import type { Metadata } from "next";

export const SITE_URL = "https://www.dianawallace.org";
export const POET_EMAIL = "dianawallacepoet@gmail.com";
export const PRESS_EMAIL = "press@dianawallace.org";
export const SHARE_IMAGE = "/og/share-card.jpg";
export const SHARE_ALT = "Diana Wallace — You were always on your way home.";

export const POET_AMAZON =
  "https://www.amazon.com/Poet-Who-Forgot-Her-Name/dp/B0GDVZ1WMC";
export const FANGS_AMAZON = "https://www.amazon.com/gp/product/B0GP1N2ZCF";

/** Live rating line. Do not shorten, round, or extend it. */
export const RATING_LINE = "★★★★★ 5.0 — 8 reviews on Amazon";
export const RANK_LINE = "#1 New Release in Women's Poetry";

export const SPOTIFY_SHOW = "https://open.spotify.com/show/22TxQiPHN1gAjE4ovhQjbk";
export const APPLE_PODCAST =
  "https://podcasts.apple.com/us/podcast/expect-nothing/id1853438881";
export const YOUTUBE_CHANNEL = "https://www.youtube.com/@DianaWallaceAuthor";

export type CatalogBook = {
  numeral: string;
  title: string;
  subtitle: string;
  blurb: string;
  href: string;
  cover: string;
  alt: string;
  amazon: string | null;
  soon?: boolean;
  rating?: string;
  rank?: string;
};

export const books: CatalogBook[] = [
  {
    numeral: "I",
    title: "The Poet Who Forgot Her Name",
    subtitle: "Poems for the Returning Self · 2025",
    blurb: "Four movements: forgetting, searching, remembering, returning.",
    href: "/books/the-poet-who-forgot-her-name",
    cover: "/covers/the-poet-who-forgot-her-name.jpg",
    alt: "Cover of The Poet Who Forgot Her Name",
    amazon: POET_AMAZON,
    rating: RATING_LINE,
    rank: RANK_LINE,
  },
  {
    numeral: "II",
    title: "The Girl Who Grew Fangs",
    subtitle: "A Book of Remembering After the Fall Into Shadow · 2026",
    blurb: "Fifty-one poems from the fall into shadow, back to herself.",
    href: "/books/the-girl-who-grew-fangs",
    cover: "/covers/the-girl-who-grew-fangs.jpg",
    alt: "Cover of The Girl Who Grew Fangs",
    amazon: FANGS_AMAZON,
  },
  {
    numeral: "III",
    title: "Year of the Fire Horse",
    subtitle: "A Book of Crossing Into Open Country",
    blurb: "For the woman who walked through fire.",
    href: "/books/year-of-the-fire-horse",
    cover: "/covers/year-of-the-fire-horse.jpg",
    alt: "Cover of Year of the Fire Horse",
    amazon: null,
    soon: true,
  },
];

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  imageAlt?: string;
  ogType?: "website" | "article" | "book";
  keywords?: string[];
};

export function pageMetadata(input: PageMetaInput): Metadata {
  const image = input.image ?? SHARE_IMAGE;
  const imageAlt = input.imageAlt ?? SHARE_ALT;
  return {
    title: input.title,
    description: input.description,
    keywords: input.keywords,
    alternates: { canonical: input.path },
    openGraph: {
      title: input.title,
      description: input.description,
      type: input.ogType ?? "website",
      url: input.path,
      images: [
        {
          url: image,
          alt: imageAlt,
          ...(image === SHARE_IMAGE ? { width: 1200, height: 630 } : {}),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@DianaWallace888",
      creator: "@DianaWallace888",
      title: input.title,
      description: input.description,
      images: [image],
    },
  };
}

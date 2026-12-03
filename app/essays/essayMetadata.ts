import type { Metadata } from "next";
import { SHARE_ALT, SHARE_IMAGE } from "@/app/lib/site";

export function essayMetadata({
  title,
  year,
  slug,
}: {
  title: string;
  year: number;
  slug: string;
}): Metadata {
  const description = `${title} — an essay by Diana Wallace.`;
  return {
    title,
    description,
    authors: [{ name: "Diana Wallace" }],
    creator: "Diana Wallace",
    publisher: "Diana Wallace",
    alternates: {
      canonical: `/essays/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      authors: ["Diana Wallace"],
      publishedTime: `${year}-01-01`,
      images: [{ url: SHARE_IMAGE, width: 1200, height: 630, alt: SHARE_ALT }],
    },
    twitter: {
      card: "summary_large_image",
      site: "@DianaWallace888",
      creator: "@DianaWallace888",
      title,
      description,
      images: [SHARE_IMAGE],
    },
    other: {
      citation_author: "Diana Wallace",
      citation_publication_date: String(year),
      citation_title: title,
      citation_section: "Essays",
      isPartOf: "Canonical Archive",
    },
  };
}

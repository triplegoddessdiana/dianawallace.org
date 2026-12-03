import Image from "next/image";
import Link from "next/link";
import {
  APPLE_PODCAST,
  SITE_URL,
  SPOTIFY_SHOW,
  YOUTUBE_CHANNEL,
  pageMetadata,
} from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "Expect Nothing",
  description:
    "Expect Nothing — spoken pieces by Diana Wallace meant to be listened to, not skimmed.",
  path: "/audio",
  image: "/audio/expect-nothing-altar.webp",
  imageAlt: "Expect Nothing, spoken pieces by Diana Wallace",
});

export default function AudioPage() {
  const podcast = {
    "@context": "https://schema.org",
    "@type": "PodcastSeries",
    name: "Expect Nothing",
    description: "Spoken pieces meant to be listened to, not skimmed.",
    url: `${SITE_URL}/audio`,
    author: { "@type": "Person", name: "Diana Wallace" },
    webFeed: SPOTIFY_SHOW,
  };

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Audio", item: `${SITE_URL}/audio` },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(podcast) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />

      <header className="page-intro">
        <div className="eyebrow">Audio</div>
        <h1>Expect Nothing</h1>
      </header>

      <nav className="listen" aria-label="Listen">
        <a href={`${SPOTIFY_SHOW}?si=60beb7a5f2b14ee7`} target="_blank" rel="noreferrer">
          Spotify
        </a>
        <a href={APPLE_PODCAST} target="_blank" rel="noreferrer">
          Apple Podcasts
        </a>
        <a href={YOUTUBE_CHANNEL} target="_blank" rel="noreferrer">
          YouTube
        </a>
      </nav>

      <figure className="audio-hero framed">
        <Image
          src="/audio/expect-nothing-altar.webp"
          alt="An open book with moon cards and a wax seal by candlelight, with a feather quill on a stone surface."
          width={1600}
          height={900}
          priority
          sizes="(max-width: 860px) 100vw, 900px"
        />
      </figure>

      <p>
        These are spoken pieces.
        <br />
        They take on a life of their own.
      </p>

      <figure className="audio-secondary framed">
        <Image
          src="/audio/expect-nothing-winter.webp"
          alt="A winter collage with a lake, snow, moon, and an analog tape recorder with soundwave fragments."
          width={1400}
          height={900}
          sizes="(max-width: 860px) 100vw, 900px"
        />
      </figure>

      <p>
        These recordings are part of a larger body of work, but they can be entered without
        context.
      </p>
      <p>
        You only need to be here long enough
        <br />
        for something to wake up—or go deeper.
      </p>
      <p>
        <Link href="/audio/the-girl-returns">The Girl Returns</Link>
        {" · "}
        <Link href="/books">Read the books</Link>
        {" · "}
        <Link href="/essays">Read the essays</Link>
      </p>
    </>
  );
}

import Link from "next/link";
import { pageMetadata } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "The Girl Returns",
  description:
    "The Girl Returns is a short audio essay by Diana Wallace exploring memory, identity, and the act of returning to oneself. Part of the Expect Nothing podcast.",
  path: "/audio/the-girl-returns",
});

export default function TheGirlReturnsPage() {
  return (
    <>
      <header className="page-intro">
        <div className="eyebrow">Audio essay</div>
        <h1>The Girl Returns</h1>
        <p className="lede">
          <em>The Girl Returns</em> is a short audio essay exploring memory, identity, and
          the act of returning to oneself. Written and performed by the author, the piece
          uses spare language and deliberate pacing to create space for reflection.
        </p>
      </header>

      <nav className="listen" aria-label="Listen">
        <a
          href="https://open.spotify.com/episode/6ZcyQJtWLpos11woDdO4Fa?si=cqX0yjd3Shur1TndEzOKQA"
          target="_blank"
          rel="noreferrer"
        >
          Spotify
        </a>
        <a
          href="https://podcasts.apple.com/us/podcast/prologue-the-girl-returns/id1853438881?i=1000747543288"
          target="_blank"
          rel="noreferrer"
        >
          Apple Podcasts
        </a>
        <a href="https://www.youtube.com/watch?v=LeU4MYuevyg" target="_blank" rel="noreferrer">
          YouTube
        </a>
      </nav>

      <div className="player">
        <iframe
          title="The Girl Returns — Spotify video player"
          src="https://open.spotify.com/embed/episode/6ZcyQJtWLpos11woDdO4Fa/video"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
        />
      </div>

      <p style={{ marginTop: "1.6rem" }}>
        <Link href="/audio">All of Expect Nothing</Link>
      </p>
    </>
  );
}

import Link from "next/link";
import { pageMetadata } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "The Work",
  description:
    "A single body of work by Diana Wallace — essays, poetry, philosophical texts, and audio. Organized by coherence, not chronology.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <header className="page-intro">
        <div className="eyebrow">The work</div>
        <h1>The Work</h1>
      </header>
      <p>
        This site houses a single body of work composed of essays, poetry, spoken audio, and
        philosophical texts. It is organized by coherence.
      </p>
      <p>
        Individual pieces may originate elsewhere, but only those that stand independently
        are included here. Nothing on this site is provisional.
      </p>

      <h2>Books</h2>
      <p>
        <Link href="/books">The books</Link> — poetry tracing an arc from forgetting to
        remembering to returning. <em>The Poet Who Forgot Her Name</em> (2025) and{" "}
        <em>The Girl Who Grew Fangs</em> (2026) are published.{" "}
        <em>Year of the Fire Horse</em> is still to come.
      </p>

      <h2>Essays</h2>
      <p>
        <Link href="/essays">Essays</Link> introducing frames — ways of seeing — on memory
        and meaning.
      </p>

      <h2>Audio</h2>
      <p>
        <Link href="/audio">Expect Nothing</Link> — spoken pieces meant to be listened to.
        Available on Spotify, Apple Podcasts, and YouTube.
      </p>

      <h2>Philosophy</h2>
      <p>
        The <Link href="/philosophy">axioms</Link> that define the conceptual boundaries of
        the work. These are constraints, not beliefs.
      </p>
    </>
  );
}

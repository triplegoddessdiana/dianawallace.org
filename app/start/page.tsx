import Link from "next/link";
import { FANGS_AMAZON, POET_AMAZON, pageMetadata } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "Start Here",
  description:
    "New to Diana Wallace? Begin with the books — The Poet Who Forgot Her Name and The Girl Who Grew Fangs. Year of the Fire Horse is still to come.",
  path: "/start",
});

export default function StartHerePage() {
  return (
    <>
      <header className="page-intro">
        <div className="eyebrow">Start here</div>
        <h1>Start here</h1>
        <p className="lede">
          This is the work of Diana Wallace, poet. The door is the books — poetry on
          forgetting, remembering, and returning.
        </p>
      </header>

      <p>Begin with the poetry. The essays remain, if you want to go further.</p>

      <section>
        <h2>If You Have Five Minutes</h2>
        <p>
          Begin with the books. Two are published:{" "}
          <Link href="/books/the-poet-who-forgot-her-name">The Poet Who Forgot Her Name</Link>{" "}
          and <Link href="/books/the-girl-who-grew-fangs">The Girl Who Grew Fangs</Link>.{" "}
          <Link href="/books/year-of-the-fire-horse">Year of the Fire Horse</Link> is still
          to come.
        </p>
        <p>
          <a href={POET_AMAZON} target="_blank" rel="noreferrer">
            Buy The Poet Who Forgot Her Name
          </a>
          <br />
          <a href={FANGS_AMAZON} target="_blank" rel="noreferrer">
            Buy The Girl Who Grew Fangs
          </a>
        </p>
      </section>

      <section>
        <h2>If You Have Thirty Minutes</h2>
        <p>
          Read{" "}
          <Link href="/books/the-poet-who-forgot-her-name">The Poet Who Forgot Her Name</Link>{" "}
          — poems for the returning self. Then, if you want the feral arc,{" "}
          <Link href="/books/the-girl-who-grew-fangs">The Girl Who Grew Fangs</Link>.
        </p>
      </section>

      <section>
        <h2>If You Want to Go Deeper</h2>
        <dl className="kv">
          <dt>Essays</dt>
          <dd>
            <Link href="/essays">Essays</Link> on memory and meaning.
          </dd>
          <dt>Philosophy</dt>
          <dd>
            The <Link href="/philosophy">axioms</Link> — constraints, not beliefs.
          </dd>
          <dt>Audio</dt>
          <dd>
            <Link href="/audio">Expect Nothing</Link> — spoken pieces meant to be listened
            to.
          </dd>
        </dl>
      </section>

      <p>
        <Link href="/about">About Diana Wallace</Link>
      </p>
    </>
  );
}

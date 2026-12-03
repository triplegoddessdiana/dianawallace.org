import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import AuthorPortrait from "./components/AuthorPortrait";
import BookTrio from "./components/BookTrio";
import LetterForm from "./components/LetterForm";
import { FANGS_AMAZON, POET_AMAZON, RANK_LINE, pageMetadata } from "./lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Diana Wallace — Poet",
    description:
      "Poems for the woman who forgot her name, grew fangs, and walked through fire. The Poet Who Forgot Her Name, The Girl Who Grew Fangs, and Year of the Fire Horse.",
    path: "/",
  }),
  title: { absolute: "Diana Wallace — Poet" },
};

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div>
          <div className="eyebrow">Poems · Diana Wallace</div>
          <h1>
            <span className="cap">Y</span>ou were always on your way <em>home.</em>
          </h1>
          <div className="clear" />
          <p className="attr">
            from the dedication to{" "}
            <Link href="/books/year-of-the-fire-horse">
              <em>Year of the Fire Horse</em>
            </Link>
          </p>
          <p className="lede">
            Poems for the woman who forgot her name, grew fangs, and walked through fire.
          </p>
          <div className="btns">
            <a className="btn solid" href={POET_AMAZON} target="_blank" rel="noreferrer">
              <span>
                Buy <i>The Poet Who Forgot Her Name</i> on Amazon
              </span>
            </a>
            <a className="btn line" href={FANGS_AMAZON} target="_blank" rel="noreferrer">
              <span>
                Buy <i>The Girl Who Grew Fangs</i>
              </span>
            </a>
          </div>
          <p className="proof">
            <span>
              <b>★★★★★</b> 5.0 — 8 reviews on Amazon
            </span>
            <span>{RANK_LINE}</span>
          </p>
        </div>
        <div className="herocover">
          <div className="plate">
            <Image
              src="/covers/the-poet-who-forgot-her-name.jpg"
              alt="Cover of The Poet Who Forgot Her Name"
              width={800}
              height={1200}
              priority
              sizes="(max-width: 860px) 240px, 380px"
            />
          </div>
        </div>
      </section>

      <div className="hair" />

      <section id="books">
        <div className="sechead">
          <div className="k">The Books</div>
          <h2>
            Three books, <em>one long way home.</em>
          </h2>
          <div className="orn" aria-hidden="true">
            <i />
          </div>
        </div>
        <BookTrio />
      </section>

      <section className="stanza">
        <blockquote>
          <span>The night found me</span>
          <span>before I found myself.</span>
          <span>She leaned close,</span>
          <span>moon-breath trembling on my cheek,</span>
          <span>
            and whispered, <em>Child…</em>
          </span>
          <span>you have been gone too long.</span>
        </blockquote>
        <cite>
          From{" "}
          <Link href="/books/the-poet-who-forgot-her-name">
            <i>The Poet Who Forgot Her Name</i>
          </Link>
        </cite>
      </section>

      <section className="about" id="about">
        <AuthorPortrait />
        <div>
          <div className="eyebrow">About</div>
          <h2>
            Hi. I’m Diana, <em>a poet.</em>
          </h2>
          <p>
            I have loved the moon my whole life, and I learned from Rumi, Hafez, and Poe.
            I’m a wife and a mother of three daughters, and I write for the woman who forgot
            her name.
          </p>
          <div className="quiet">
            I also host a small spoken-word podcast, <Link href="/audio">Expect Nothing</Link>.
            My <Link href="/essays">essays</Link> live here too.
          </div>
        </div>
      </section>

      <section className="signup" id="letters">
        <h2>
          New poems, <em>by letter.</em>
        </h2>
        <p>
          New poems and book news by email, including first word when{" "}
          <i>Year of the Fire Horse</i> is out.
        </p>
        <LetterForm />
        <p className="letter-note">
          Placeholder — no mailing list is connected yet. Sending this opens an email to
          Diana.
        </p>
      </section>
    </>
  );
}

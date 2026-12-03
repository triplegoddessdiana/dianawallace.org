import Image from "next/image";
import Link from "next/link";
import AuthorPortrait from "@/app/components/AuthorPortrait";
import { SITE_URL, pageMetadata } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Diana Wallace is a poet, a wife, and a mother of three daughters. She writes for the woman who forgot her name, and she hosts the Expect Nothing podcast.",
  path: "/about",
  image: "/about/diana-profile.jpg",
  imageAlt: "Poet Diana Wallace",
});

export default function AboutPage() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Diana Wallace",
    url: SITE_URL,
    sameAs: ["https://x.com/DianaWallace888"],
    jobTitle: "Poet",
    works: [
      { "@type": "Book", name: "The Poet Who Forgot Her Name" },
      { "@type": "Book", name: "The Girl Who Grew Fangs" },
      { "@type": "Book", name: "Year of the Fire Horse" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <section className="about">
        <AuthorPortrait priority />
        <div>
          <div className="eyebrow">About</div>
          <h1>
            Hi. I’m Diana, <em>a poet.</em>
          </h1>
          <p>
            I have loved the moon my whole life, and I learned from Rumi, Hafez, and Poe.
            I’m a wife and a mother of three daughters, and I write for the woman who forgot
            her name.
          </p>
          <p>
            I’m the author of{" "}
            <Link href="/books/the-poet-who-forgot-her-name">
              <em>The Poet Who Forgot Her Name</em>
            </Link>
            ,{" "}
            <Link href="/books/the-girl-who-grew-fangs">
              <em>The Girl Who Grew Fangs</em>
            </Link>
            , and{" "}
            <Link href="/books/year-of-the-fire-horse">
              <em>Year of the Fire Horse</em>
            </Link>
            .
          </p>
          <div className="quiet">
            I also host a small spoken-word podcast, <Link href="/audio">Expect Nothing</Link>.
            My <Link href="/essays">essays</Link> live here too.
          </div>
          <div className="quiet">
            Before working primarily in language, I kept a visual practice focused on the
            relationship between humans and non-human life. That work remains collected as{" "}
            <Link href="/need-more-wildlife">Need More Wildlife</Link>.
          </div>
          <div className="quiet">I also founded Aliholly.</div>
          <figure className="signature">
            <Image
              src="/about/diana-wallace-signature.png"
              alt="Signature of Diana Wallace, poet"
              width={320}
              height={156}
            />
          </figure>
        </div>
      </section>
    </>
  );
}

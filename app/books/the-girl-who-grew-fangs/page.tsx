import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlsoBy } from "@/app/components/BookTrio";
import { FANGS_AMAZON, SITE_URL, pageMetadata } from "@/app/lib/site";

const PATH = "/books/the-girl-who-grew-fangs";
const PAGE = `${SITE_URL}${PATH}`;

export const metadata: Metadata = pageMetadata({
  title: "The Girl Who Grew Fangs",
  description:
    "The Girl Who Grew Fangs: A Book of Remembering After the Fall Into Shadow. Fifty-one poems by Diana Wallace. But the soul, like the wolf, does not forget its own nature.",
  path: PATH,
  image: "/covers/the-girl-who-grew-fangs.jpg",
  imageAlt: "Cover of The Girl Who Grew Fangs by Diana Wallace",
  ogType: "book",
});

export default function FangsPage() {
  const bookLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "The Girl Who Grew Fangs: A Book of Remembering After the Fall Into Shadow",
    url: PAGE,
    author: { "@type": "Person", name: "Diana Wallace", url: SITE_URL },
    bookFormat: "https://schema.org/Paperback",
    isbn: "9798994577424",
    datePublished: "2026-02-17",
    description:
      "Fifty-one poems in four parts. But the soul, like the wolf, does not forget its own nature.",
    genre: "Poetry",
    inLanguage: "en",
    image: `${SITE_URL}/covers/the-girl-who-grew-fangs.jpg`,
    potentialAction: { "@type": "BuyAction", target: FANGS_AMAZON },
  };

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Books", item: `${SITE_URL}/books` },
      { "@type": "ListItem", position: 3, name: "The Girl Who Grew Fangs", item: PAGE },
    ],
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />

      <header className="book-hero">
        <div className="plate">
          <Image
            src="/covers/the-girl-who-grew-fangs.jpg"
            alt="Cover of The Girl Who Grew Fangs by Diana Wallace"
            width={800}
            height={1200}
            priority
            sizes="(max-width: 860px) 250px, 300px"
          />
        </div>
        <div>
          <div className="eyebrow">II · 2026</div>
          <h1>
            The Girl Who <em>Grew Fangs</em>
          </h1>
          <p className="sub">A Book of Remembering After the Fall Into Shadow</p>
          <p className="lede">Fifty-one poems from the fall into shadow, back to herself.</p>
          <a className="btn solid" href={FANGS_AMAZON} target="_blank" rel="noreferrer">
            Buy on Amazon
          </a>
        </div>
      </header>

      <div className="book-body">
        <blockquote className="excerpt">
          <p>
            <em>But the soul, like the wolf, does not forget its own nature.</em>
          </p>
        </blockquote>

        <section>
          <p>
            Where <em>The Poet Who Forgot Her Name</em> traced a moon arc — forgetting and
            remembering by moonlight — this book follows the feral arc: the descent into
            shadow, the growl that becomes a prayer, and the long clawing return to
            selfhood.
          </p>
          <p>
            These fifty-one poems move through darkening, turning, integration, and return.
            They are for anyone who has fallen — and found teeth where there used to be
            silence.
          </p>
        </section>

        <section>
          <h2>Structure</h2>
          <ol className="book-parts">
            <li>
              <strong>Darkening</strong> — The fall into shadow. The world narrows. The
              familiar self dissolves.
            </li>
            <li>
              <strong>Turning</strong> — Something feral stirs. The body remembers what the
              mind forgot. Instinct returns before language does.
            </li>
            <li>
              <strong>Integration</strong> — The wolf and the woman meet. Neither is
              destroyed. A harder, wilder wholeness takes shape.
            </li>
            <li>
              <strong>Return</strong> — She walks back — not tame, not broken. Carrying
              everything. Fangs and all.
            </li>
          </ol>
        </section>

        <section>
          <h2>Details</h2>
          <dl className="details">
            <div>
              <dt>Poems</dt>
              <dd>51</dd>
            </div>
            <div>
              <dt>ISBN</dt>
              <dd>979-8-9945774-2-4</dd>
            </div>
            <div>
              <dt>Published</dt>
              <dd>February 17, 2026</dd>
            </div>
            <div>
              <dt>Edition</dt>
              <dd>First</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>Paperback $16.99 · eBook $9.99</dd>
            </div>
          </dl>
        </section>

        <section>
          <h2>Get the Book</h2>
          <p>
            <a href={FANGS_AMAZON} target="_blank" rel="noreferrer">
              Buy on Amazon
            </a>
          </p>
        </section>

        <AlsoBy except={PATH} />

        <p>
          <Link href="/audio">Listen: Expect Nothing</Link>
        </p>
      </div>
    </article>
  );
}

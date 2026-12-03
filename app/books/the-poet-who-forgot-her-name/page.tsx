import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlsoBy } from "@/app/components/BookTrio";
import {
  POET_AMAZON,
  RANK_LINE,
  RATING_LINE,
  SITE_URL,
  pageMetadata,
} from "@/app/lib/site";

const PATH = "/books/the-poet-who-forgot-her-name";
const PAGE = `${SITE_URL}${PATH}`;

export const metadata: Metadata = {
  ...pageMetadata({
    title: "The Poet Who Forgot Her Name",
    description:
      "The Poet Who Forgot Her Name: Poems for the Returning Self by Diana Wallace is a poetry collection about trauma, survival, lost identity, emotional healing, and returning to yourself.",
    path: PATH,
    image: "/covers/the-poet-who-forgot-her-name.jpg",
    imageAlt: "Cover of The Poet Who Forgot Her Name by Diana Wallace",
    ogType: "book",
    keywords: [
      "The Poet Who Forgot Her Name",
      "Diana Wallace",
      "trauma healing poetry",
      "poetry books about healing from trauma",
      "poems for trauma survivors",
      "poetry about reclaiming identity",
      "poetry about emotional abuse",
      "poems about finding yourself again",
      "books for women healing from trauma",
    ],
  }),
};

export default function PoetPage() {
  const bookLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    "@id": `${PAGE}#book`,
    name: "The Poet Who Forgot Her Name: Poems for the Returning Self",
    alternateName: "The Poet Who Forgot Her Name",
    url: PAGE,
    author: {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Diana Wallace",
      url: SITE_URL,
    },
    bookFormat: "https://schema.org/Paperback",
    isbn: "9798241723536",
    numberOfPages: 216,
    datePublished: "2025",
    description:
      "A poetry collection about trauma, survival, lost identity, emotional healing, reclaiming voice, and returning to yourself.",
    genre: [
      "Poetry",
      "Trauma and healing poetry",
      "Women's poetry",
      "Poetry about identity and survival",
    ],
    inLanguage: "en",
    publisher: "Independent",
    image: `${SITE_URL}/covers/the-poet-who-forgot-her-name.jpg`,
    potentialAction: {
      "@type": "BuyAction",
      target: POET_AMAZON,
    },
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is The Poet Who Forgot Her Name about?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It is a poetry collection about trauma, survival, lost identity, finding your voice, emotional healing, and returning to yourself.",
        },
      },
      {
        "@type": "Question",
        name: "Is The Poet Who Forgot Her Name a book about healing from trauma?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The collection explores emotional survival, identity loss, silence, boundaries, self-worth, and reclaiming the self after trauma. It is literature, not a replacement for professional mental-health care.",
        },
      },
      {
        "@type": "Question",
        name: "Who wrote The Poet Who Forgot Her Name?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Poet and filmmaker Diana Wallace wrote The Poet Who Forgot Her Name: Poems for the Returning Self.",
        },
      },
    ],
  };

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Books", item: `${SITE_URL}/books` },
      { "@type": "ListItem", position: 3, name: "The Poet Who Forgot Her Name", item: PAGE },
    ],
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />

      <header className="book-hero">
        <div className="plate">
          <Image
            src="/covers/the-poet-who-forgot-her-name.jpg"
            alt="Cover of The Poet Who Forgot Her Name by Diana Wallace"
            width={800}
            height={1200}
            priority
            sizes="(max-width: 860px) 250px, 300px"
          />
        </div>
        <div>
          <div className="eyebrow">I · 2025</div>
          <h1>
            The Poet Who <em>Forgot Her Name</em>
          </h1>
          <p className="sub">Poems for the Returning Self</p>
          <p className="lede">
            Poetry for the woman who survived by becoming smaller — and is ready to return
            to herself.
          </p>
          <a className="btn solid" href={POET_AMAZON} target="_blank" rel="noreferrer">
            Buy on Amazon
          </a>
          <p className="proof">
            <span>{RATING_LINE}</span>
            <span>{RANK_LINE}</span>
          </p>
        </div>
      </header>

      <div className="book-body">
        <section>
          <h2>Poetry for Healing After Trauma</h2>
          <p>
            <strong>The Poet Who Forgot Her Name</strong> gives language to places trauma
            can leave unnamed: silence, dissociation, self-abandonment, grief, survival, and
            the search for a voice that still belongs to you. It is poetry for readers who
            survived by becoming smaller—and are ready to return to themselves.
          </p>
          <p>
            This book began in the dark. These poems were written to mark the path back with
            a light — written as evidence that a woman can disappear slowly, notice the
            disappearance, and choose to return. That the returning is not a single moment,
            but a practice. And that the light was never gone — only unclaimed.
          </p>
        </section>

        <section>
          <h2>Who This Book Is For</h2>
          <p>
            Readers seeking trauma-healing poetry, poems about emotional abuse, boundaries,
            lost identity, grief, recovery, self-worth, and finding yourself again will
            recognize this territory. The book offers witness and companionship rather than a
            clinical program.
          </p>
          <p>
            It is especially for women returning to themselves after trauma, loss,
            controlling relationships, burnout, or years spent disappearing inside other
            people&apos;s needs.
          </p>
        </section>

        <section>
          <h2>Structure</h2>
          <ol className="book-parts">
            <li>
              <strong>The Forgetting</strong> — How a woman learns to disappear. Silence as
              survival. Obedience mistaken for peace.
            </li>
            <li>
              <strong>The Search</strong> — The ache that becomes a compass. Moon, wind,
              stars, dust. Something in the dark still breathing.
            </li>
            <li>
              <strong>The Remembering</strong> — Moonlight as recognition. The name returns
              — not spoken, but remembered. The self that was never lost, only unclaimed.
            </li>
            <li>
              <strong>The Return</strong> — A woman who walks back into her own light. Not
              as triumph — as arrival.
            </li>
          </ol>
        </section>

        <section>
          <h2>From the Prologue</h2>
          <blockquote className="excerpt">
            <p>
              The night found me
              <br />
              before I found myself.
              <br />
              She leaned close,
              <br />
              moon-breath trembling on my cheek,
              <br />
              and whispered, <em>Child…</em>
              <br />
              you have been gone too long.
            </p>
            <p>
              I tried to answer
              <br />
              but my voice was dust,
              <br />
              a forgotten language
              <br />
              tucked beneath my ribs.
              <br />
              So the stars spoke for me.
              <br />
              They pulsed like a broken heartbeat
              <br />
              trying to remember its rhythm.
            </p>
          </blockquote>
        </section>

        <section>
          <h2>Details</h2>
          <dl className="details">
            <div>
              <dt>Format</dt>
              <dd>Paperback</dd>
            </div>
            <div>
              <dt>Pages</dt>
              <dd>216</dd>
            </div>
            <div>
              <dt>ISBN</dt>
              <dd>979-8-241-72353-6</dd>
            </div>
            <div>
              <dt>Published</dt>
              <dd>2025</dd>
            </div>
            <div>
              <dt>Edition</dt>
              <dd>First</dd>
            </div>
          </dl>
        </section>

        <section>
          <h2>Reader Response</h2>
          <p>{RATING_LINE}</p>
          <p>{RANK_LINE}</p>
        </section>

        <section>
          <h2>Get the Book</h2>
          <p>
            <a href={POET_AMAZON} target="_blank" rel="noreferrer">
              Buy on Amazon
            </a>
          </p>
        </section>

        <section>
          <h2>Questions Readers Ask</h2>
          <h3>What is <em>The Poet Who Forgot Her Name</em> about?</h3>
          <p>
            It is a poetry collection about trauma, survival, lost identity, finding your
            voice, emotional healing, and returning to yourself.
          </p>
          <h3>Is it a trauma-recovery book?</h3>
          <p>
            It is literary poetry grounded in themes of trauma and emotional healing. It can
            offer recognition and language for difficult experiences, but it is not therapy
            or a substitute for professional care.
          </p>
          <h3>Who is Diana Wallace?</h3>
          <p>
            Diana Wallace is a poet and filmmaker. <em>The Poet Who Forgot Her Name</em> is
            her 2025 collection.
          </p>
          <p>
            <Link href="/guides/poetry-for-healing-after-trauma">
              Read: Poetry for Healing After Trauma
            </Link>
          </p>
          <p>
            <Link href="/guides/poems-about-finding-yourself-again">
              Read: Poems About Finding Yourself Again
            </Link>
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

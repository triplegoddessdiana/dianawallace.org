import Image from "next/image";
import { AlsoBy } from "@/app/components/BookTrio";
import { SITE_URL, pageMetadata } from "@/app/lib/site";

const PATH = "/books/year-of-the-fire-horse";
const PAGE = `${SITE_URL}${PATH}`;

export const metadata = pageMetadata({
  title: "Year of the Fire Horse",
  description:
    "Year of the Fire Horse: A Book of Crossing Into Open Country, by Diana Wallace. For the woman who walked through fire. Coming soon.",
  path: PATH,
  image: "/covers/year-of-the-fire-horse.jpg",
  imageAlt: "Cover of Year of the Fire Horse by Diana Wallace",
  ogType: "book",
});

export default function FireHorsePage() {
  const bookLd = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: "Year of the Fire Horse: A Book of Crossing Into Open Country",
    url: PAGE,
    author: { "@type": "Person", name: "Diana Wallace", url: SITE_URL },
    description: "For the woman who walked through fire. Coming soon.",
    genre: "Poetry",
    inLanguage: "en",
    image: `${SITE_URL}/covers/year-of-the-fire-horse.jpg`,
  };

  const crumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Books", item: `${SITE_URL}/books` },
      { "@type": "ListItem", position: 3, name: "Year of the Fire Horse", item: PAGE },
    ],
  };

  return (
    <article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(bookLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />

      <header className="book-hero">
        <div className="plate">
          <Image
            src="/covers/year-of-the-fire-horse.jpg"
            alt="Cover of Year of the Fire Horse by Diana Wallace"
            width={800}
            height={1200}
            priority
            sizes="(max-width: 860px) 250px, 300px"
          />
        </div>
        <div>
          <div className="eyebrow">III · Coming soon</div>
          <h1>
            Year of the <em>Fire Horse</em>
          </h1>
          <p className="sub">A Book of Crossing Into Open Country</p>
          <p className="lede">For the woman who walked through fire.</p>
          <span className="soon">Coming soon</span>
        </div>
      </header>

      <div className="book-body">
        <blockquote className="excerpt">
          <p>You were always on your way home.</p>
        </blockquote>
        <p className="attr">from the dedication</p>
        <AlsoBy except={PATH} />
      </div>
    </article>
  );
}

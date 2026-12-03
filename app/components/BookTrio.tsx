import Image from "next/image";
import Link from "next/link";
import { books, type CatalogBook } from "@/app/lib/site";

function Cover({ book }: { book: CatalogBook }) {
  return (
    <Link href={book.href} className="cv">
      <Image
        src={book.cover}
        alt={book.alt}
        width={800}
        height={1200}
        sizes="(max-width: 860px) 230px, 290px"
      />
      {book.soon ? <span className="ribbon">Coming soon</span> : null}
    </Link>
  );
}

export default function BookTrio() {
  return (
    <div className="trio">
      {books.map((book) => (
        <article className="book" key={book.href}>
          <Cover book={book} />
          <div className="num">{book.numeral}</div>
          <h3>
            <Link href={book.href}>{book.title}</Link>
          </h3>
          <div className="sub">{book.subtitle}</div>
          <p>{book.blurb}</p>
          {book.amazon ? (
            <a className="btn solid" href={book.amazon} target="_blank" rel="noreferrer">
              Buy on Amazon
            </a>
          ) : (
            <span className="soon">Coming soon</span>
          )}
          {book.rating ? (
            <div className="badge">
              <div>{book.rating}</div>
              {book.rank ? <div>{book.rank}</div> : null}
            </div>
          ) : null}
        </article>
      ))}
    </div>
  );
}

export function AlsoBy({ except }: { except: string }) {
  const others = books.filter((book) => book.href !== except);
  return (
    <section className="also">
      <h2>The other books</h2>
      <ul>
        {others.map((book) => (
          <li key={book.href}>
            <Link href={book.href}>
              <em>{book.title}</em>
            </Link>
            {book.amazon ? (
              <>
                {" · "}
                <a href={book.amazon} target="_blank" rel="noreferrer">
                  Buy on Amazon
                </a>
              </>
            ) : (
              " · Coming soon"
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

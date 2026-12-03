import BookTrio from "@/app/components/BookTrio";
import { pageMetadata } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "Books",
  description:
    "Three books by Diana Wallace: The Poet Who Forgot Her Name (2025), The Girl Who Grew Fangs (2026, fifty-one poems), and Year of the Fire Horse, coming soon.",
  path: "/books",
});

export default function BooksPage() {
  return (
    <>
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
    </>
  );
}

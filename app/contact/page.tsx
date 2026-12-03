import { POET_EMAIL, pageMetadata } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact Diana Wallace, poet, for correspondence regarding the work.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <header className="page-intro">
        <div className="eyebrow">Contact</div>
        <h1>Write to Diana.</h1>
      </header>
      <p>
        For correspondence regarding the work, write Diana Wallace, poet:
        <br />
        <a href={`mailto:${POET_EMAIL}`}>{POET_EMAIL}</a>
      </p>
      <p>
        For a reading or bookstore evening, write Diana Wallace, poet, at{" "}
        <a href={`mailto:${POET_EMAIL}`}>{POET_EMAIL}</a>.
      </p>
    </>
  );
}

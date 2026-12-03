import Link from "next/link";
import { POET_EMAIL, PRESS_EMAIL, pageMetadata } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "Press",
  description:
    "Press inquiries for Diana Wallace, poet and author of The Poet Who Forgot Her Name, The Girl Who Grew Fangs, and Year of the Fire Horse.",
  path: "/press",
});

export default function PressPage() {
  return (
    <>
      <header className="page-intro">
        <div className="eyebrow">Press</div>
        <h1>Press</h1>
      </header>
      <p>
        Diana Wallace is a poet — author of <em>The Poet Who Forgot Her Name</em>,{" "}
        <em>The Girl Who Grew Fangs</em>, and the forthcoming <em>Year of the Fire Horse</em>{" "}
        — and the host of <Link href="/audio">Expect Nothing</Link>, a spoken audio series.
        Her essays on human agency, attention, and meaning are collected at{" "}
        <Link href="/essays">www.dianawallace.org/essays</Link>.
      </p>
      <p>
        Press inquiries:
        <br />
        <a href={`mailto:${PRESS_EMAIL}`}>{PRESS_EMAIL}</a>
      </p>
      <p>
        For a reading or bookstore evening, write Diana Wallace, poet, at{" "}
        <a href={`mailto:${POET_EMAIL}`}>{POET_EMAIL}</a>.
      </p>
    </>
  );
}

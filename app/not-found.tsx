import Link from "next/link";

export default function NotFound() {
  return (
    <header className="page-intro">
      <div className="eyebrow">404</div>
      <h1>This page is not here.</h1>
      <p className="lede">
        <Link href="/">Return home</Link>
        {" · "}
        <Link href="/books">See the books</Link>
      </p>
    </header>
  );
}

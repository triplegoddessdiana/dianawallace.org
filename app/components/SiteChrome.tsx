"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { POET_EMAIL } from "@/app/lib/site";

const NAV = [
  { href: "/books", label: "Books" },
  { href: "/about", label: "About" },
  { href: "/essays", label: "Essays" },
  { href: "/contact", label: "Contact" },
];

const MORE = [
  { href: "/audio", label: "Expect Nothing" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/work", label: "The Work" },
  { href: "/start", label: "Start Here" },
  { href: "/need-more-wildlife", label: "Need More Wildlife" },
  { href: "/press", label: "Press" },
  { href: "/privacy", label: "Privacy" },
  { href: "/security", label: "Security" },
  { href: "/guides/poetry-for-healing-after-trauma", label: "Poetry for Healing" },
  { href: "/guides/poems-about-finding-yourself-again", label: "Finding Yourself" },
];

function isCurrent(path: string, href: string) {
  if (href === "/books") return path === "/books" || path.startsWith("/books/");
  if (href === "/essays") return path === "/essays" || path.startsWith("/essays/");
  if (href === "/audio") return path === "/audio" || path.startsWith("/audio/");
  return path === href;
}

export default function SiteChrome({ children }: { children: ReactNode }) {
  const path = usePathname();
  const home = path === "/";
  const year = new Date().getFullYear();

  return (
    <div className="frame">
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header>
        <Link className="wordmark" href="/">
          Diana Wallace
        </Link>
        <nav aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(path, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      <div className="hair" />
      <main id="content" className={home ? "home" : "sheet"}>
        {children}
      </main>
      <footer>
        <div className="footer-main">
          <Link className="wordmark" href="/">
            Diana Wallace
          </Link>
          <a href={`mailto:${POET_EMAIL}`}>{POET_EMAIL}</a>
          <span>© {year}</span>
        </div>
        <nav className="footer-more" aria-label="More">
          {MORE.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isCurrent(path, item.href) ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </footer>
    </div>
  );
}

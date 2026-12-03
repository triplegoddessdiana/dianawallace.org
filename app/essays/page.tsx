import Link from "next/link";
import { getPublicEssays, ESSAY_CATEGORIES } from "@/app/lib/essays";
import { pageMetadata } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "Essays",
  description:
    "Essays by Diana Wallace on memory and meaning. Frames for seeing.",
  path: "/essays",
});

export default function EssaysPage() {
  const essays = getPublicEssays();

  return (
    <>
      <header className="page-intro">
        <div className="eyebrow">Essays</div>
        <h1>Essays</h1>
        <p className="lede">
          Essays here introduce frames — ways of seeing — through which questions become
          visible.
        </p>
      </header>

      {ESSAY_CATEGORIES.map((category) => {
        const categoryEssays = essays.filter((essay) => essay.category === category);
        if (categoryEssays.length === 0) return null;
        return (
          <section key={category}>
            <h2>{category}</h2>
            <ul>
              {categoryEssays.map((essay) => (
                <li key={essay.slug}>
                  <Link href={`/essays/${essay.slug}`}>{essay.title}</Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}

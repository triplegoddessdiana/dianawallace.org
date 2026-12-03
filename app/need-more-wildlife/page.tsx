import { artworks } from "./gallery-data";
import { pageMetadata } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "Need More Wildlife",
  description:
    "Need More Wildlife — a visual archive by Diana Wallace, focused on the relationship between humans and non-human life.",
  path: "/need-more-wildlife",
});

export default function NeedMoreWildlifePage() {
  return (
    <>
      <header className="page-intro">
        <div className="eyebrow">Archive</div>
        <h1>Need More Wildlife</h1>
        <p className="lede">
          A visual archive: work focused on the relationship between humans and non-human
          life.
        </p>
      </header>

      <figure className="nmw-photo framed">
        <img src="/need-more-wildlife/me-and-danny.jpg" alt="Diana Wallace holding a rabbit" />
      </figure>

      <p>
        This work predates the writing here. It remains collected as{" "}
        <strong>Need More Wildlife</strong>.
      </p>

      <div className="nmw-gallery">
        {artworks.map((art) => (
          <figure key={art.localPath} className="nmw-card">
            <div className="nmw-card-img">
              <img src={art.localPath} alt={art.title} loading="lazy" />
            </div>
            <figcaption className="nmw-card-info">
              <span className="nmw-card-title">{art.title}</span>
              <span className="nmw-card-meta">
                {art.medium}
                {art.size ? ` · ${art.size}` : ""}
              </span>
              {art.status === "SOLD" && <span className="nmw-card-sold">Sold</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}

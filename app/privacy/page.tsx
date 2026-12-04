import { pageMetadata } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "Privacy",
  description: "Privacy policy for www.dianawallace.org.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <header className="page-intro">
        <div className="eyebrow">Privacy</div>
        <h1>Privacy</h1>
      </header>
      <p>
        This site does not use tracking cookies or collect personal data beyond what you
        choose to share.
      </p>
      <p>
        Asking for new poems opens an email to me. This site does not store the address
        you type.
      </p>
      <p>
        There are no accounts, no analytics, and no advertising trackers. The type on
        these pages is stored with the site. It is not loaded from another company.
      </p>
      <p>
        Links to Amazon, Spotify, Apple Podcasts, and YouTube leave this site when you
        follow them. The player on the page for <em>The Girl Returns</em> is Spotify’s
        player, shown inside the page. Spotify then handles that player under its own
        terms.
      </p>
      <p>
        A short note on how the site is locked down lives on the{" "}
        <a href="/security">security</a> page.
      </p>
    </>
  );
}

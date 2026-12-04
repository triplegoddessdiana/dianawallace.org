import { POET_EMAIL, pageMetadata } from "@/app/lib/site";

export const metadata = pageMetadata({
  title: "Security",
  description:
    "How dianawallace.org protects visitors. No accounts, no trackers, and the letter form never reaches a server here.",
  path: "/security",
});

export default function SecurityPage() {
  return (
    <>
      <header className="page-intro">
        <div className="eyebrow">Security</div>
        <h1>Security</h1>
      </header>
      <p>
        This site is served over HTTPS. The browser is told to keep using HTTPS, to refuse
        to put the site inside another site’s frame, and not to guess a file’s type.
      </p>
      <p>
        Pages are only allowed to load scripts, fonts, and pictures from this site itself.
        The one exception is the player on <em>The Girl Returns</em>, which is Spotify’s
        own player. Links to Amazon, Spotify, Apple Podcasts, and YouTube leave this site
        when you choose them. They are not loaded into the page.
      </p>
      <p>
        The site does not ask for your camera, microphone, or location. There are no
        accounts and no sessions.
      </p>
      <p>
        The new-poems form does not send your address to a server on this site. Pressing
        send opens a short note in your email app, addressed to me. Nothing from that form
        is stored here.
      </p>
      <p>
        If something on the site looks wrong, write to{" "}
        <a href={`mailto:${POET_EMAIL}`}>{POET_EMAIL}</a>.
      </p>
    </>
  );
}

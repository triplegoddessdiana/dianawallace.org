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
    </>
  );
}

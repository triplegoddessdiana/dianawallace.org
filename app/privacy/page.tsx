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
        The new-poems form on the home page is not connected to a mailing list. It opens an
        email to Diana. This site does not store the address you type.
      </p>
    </>
  );
}

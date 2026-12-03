"use client";

import { useState } from "react";
import { POET_EMAIL } from "@/app/lib/site";

/**
 * TODO: Connect a real email provider.
 * There is no mailing list yet. This form only opens a mailto to Diana.
 */
export default function LetterForm() {
  const [email, setEmail] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = email.trim();
    const body = address
      ? `Please send new poems and book news to ${address}.`
      : "Please send new poems and book news.";
    window.location.href = `mailto:${POET_EMAIL}?subject=${encodeURIComponent(
      "New poems, by letter",
    )}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      className="letter-form"
      action={`mailto:${POET_EMAIL}`}
      method="post"
      encType="text/plain"
      onSubmit={submit}
    >
      <label className="sr-only" htmlFor="letter-email">
        Email address
      </label>
      <input
        id="letter-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="Your email address"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <button type="submit">Send me poems</button>
    </form>
  );
}

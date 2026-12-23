"use client";

import { useState } from "react";

import { Check, Send } from "lucide-react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!email.trim()) return;

    setSubscribed(true);
    setEmail("");
  };

  if (subscribed) {
    return (
      <p className="flex items-center gap-2 rounded-full bg-white/10 px-5 py-3 text-sm text-white">
        <Check size={18} className="text-secondary" />
        Thanks for subscribing! Check your inbox soon.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full items-center gap-2 rounded-full bg-white p-1.5 shadow-sm"
    >
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>

      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Enter your email"
        className="min-w-0 flex-1 bg-transparent px-4 py-2 text-sm text-foreground placeholder:text-text-secondary"
      />

      <button
        type="submit"
        className="flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover"
      >
        Subscribe
        <Send size={16} />
      </button>
    </form>
  );
}

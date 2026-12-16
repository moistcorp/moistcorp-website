"use client";

import { attribution } from "./Traffic";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { FormEvent, useState } from "react";

export default function ContactForm({ selectedProduct = "" }: { selectedProduct?: string }) {
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const pending = state === "submitting";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form));
    setState("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, attribution: attribution() }),
        signal: AbortSignal.timeout(20000),
      });
      if (response.ok && (await response.json()).success) {
        setState("success");
        return;
      }
      setError(response.status === 429
        ? "Too many requests. Please wait 15 minutes before trying again."
        : response.status === 400
          ? "Check your name and email, then try again."
          : "We couldn’t send your request. Your details are still here.");
    } catch {
      setError("We couldn’t confirm your request. Check your connection before trying again.");
    }
    setState("error");
  }

  if (state === "success") {
    return (
      <div className="appointment-panel" role="status">
        <Banner status="success" title="Request sent" description="We’ll email you to agree on a time. Your appointment isn’t booked yet." />
      </div>
    );
  }

  return (
    <form className="appointment-panel" onSubmit={handleSubmit} method="post" action="/api/contact">
      <input type="text" name="companyWebsiteConfirmation" hidden tabIndex={-1} autoComplete="off" />
      <fieldset disabled={pending}>
        <label>
          Full name
          <input name="fullName" autoComplete="name" required pattern=".*\S.*" maxLength={200} />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required maxLength={254}
            pattern="[^\s@]+@[^\s@]+\.[^\s@]{2,}" title="Enter a complete email address, such as name@example.com" />
        </label>
        <label className="appointment-wide">
          What are you making? <span>(optional)</span>
          <textarea
            name="message" rows={3} maxLength={5000}
            defaultValue={selectedProduct ? `I’m interested in ${selectedProduct}. ` : ""}
            placeholder="Share a style, quantity or target delivery date."
          />
        </label>
        <details className="appointment-wide">
          <summary>Add brand, phone or preferred time</summary>
          <div className="appointment-extras">
            <label>
              Brand or company <span>(optional)</span>
              <input name="company" autoComplete="organization" maxLength={150} />
            </label>
            <label>
              Phone number <span>(optional)</span>
              <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
            </label>
            <label className="appointment-wide">
              When can we reach you? <span>(optional)</span>
              <input name="availability" placeholder="e.g. Weekday afternoons, IST" maxLength={150} />
            </label>
          </div>
        </details>
      </fieldset>
      <Button type="submit" label={pending ? "Sending…" : "Request an appointment"}
        className="appointment-submit" isLoading={pending} variant="primary" size="lg" width="100%" />
      {state === "error" && (
        <div role="alert">
          <Banner status="error" title={error}
            description={<>You can also email <a href="mailto:info@moistcorp.com">info@moistcorp.com</a>.</>} />
        </div>
      )}
    </form>
  );
}

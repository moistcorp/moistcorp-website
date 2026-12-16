"use client";

import { Button } from "@astryxdesign/core/Button";

export default function GlobalError({ reset }: { reset: () => void }) {
  return (
    <main id="main-content" className="section">
      <div className="container narrow recovery">
        <h1>We couldn&apos;t load this page.</h1>
        <p className="hero-text">
          Please try again, or return to the homepage.
        </p>
        <Button label="Try again" variant="primary" size="lg" onClick={reset} />
      </div>
    </main>
  );
}

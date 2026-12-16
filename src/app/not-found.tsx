import { ArrowLink } from "@/components/System";

export default function NotFound() {
  return (
    <main id="main-content" className="section">
      <div className="container narrow recovery">
        <h1>That page isn&apos;t available.</h1>
        <p className="hero-text">
          The page may have moved, or the address may be incorrect.
        </p>
        <ArrowLink href="/">Return home</ArrowLink>
      </div>
    </main>
  );
}

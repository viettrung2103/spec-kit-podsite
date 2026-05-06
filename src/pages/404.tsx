import Link from "next/link";

export default function Custom404() {
  return (
    <main className="page-section not-found-page">
      <div className="page-header">
        <p className="eyebrow">404</p>
        <h1>Page not found</h1>
        <p>
          We couldn't find that page. Return to the homepage or explore
          episodes.
        </p>
        <Link href="/" className="button-primary">
          Back to home
        </Link>
      </div>
    </main>
  );
}

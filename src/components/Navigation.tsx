import Link from "next/link";

export default function Navigation() {
  return (
    <header className="site-header">
      <div className="brand">
        <Link href="/">Podsite</Link>
      </div>
      <nav className="site-nav">
        <Link href="/episodes">Episodes</Link>
        <Link href="/about">About</Link>
        <Link href="/faq">FAQ</Link>
      </nav>
    </header>
  );
}

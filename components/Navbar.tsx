import Link from "next/link";
export default function Navbar() {
  return (
    <header className="lm-header">
      <Link href="/" className="lm-brand" aria-label="LetMeKnow home">
        letmeknow<span>↘</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link href="/#how-it-works">How it works</Link>
        <Link href="/#tracked-products">Explore products</Link>
        <a
          href="https://www.saifm.pro"
          target="_blank"
          rel="noopener noreferrer"
        >
          By Saif ↗
        </a>
      </nav>
    </header>
  );
}

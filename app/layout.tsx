import Navbar from "@/components/Navbar";
import Link from "next/link";
import "./globals.css";
import "@fontsource-variable/manrope";
import "@fontsource-variable/sora";
import type { Metadata } from "next";
export const metadata: Metadata = {
  title: {
    default: "LetMeKnow — A little patience. A better price.",
    template: "%s | LetMeKnow",
  },
  description:
    "Follow Amazon product prices, explore price history, and keep an eye on the things you love. A project by Saif Mahammed.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="max-w-10xl mx-auto">
          {children}
        </main>
        <footer className="lm-footer">
          <Link href="/" className="lm-brand">
            letmeknow<span>↘</span>
          </Link>
          <p>A little patience. A better price.</p>
          <a
            href="https://www.saifm.pro"
            target="_blank"
            rel="noopener noreferrer"
          >
            Built by Saif Mahammed ↗
          </a>
        </footer>
      </body>
    </html>
  );
}

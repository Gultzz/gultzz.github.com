import Link from "next/link";

export default function RootPage() {
  return (
    <main className="visually-hidden">
      <h1>Gustavo Schultz — Fullstack Developer</h1>
      <nav aria-label="Language">
        <Link href="/pt/" prefetch={false}>
          Português
        </Link>
        <Link href="/en/" prefetch={false} lang="en">
          English
        </Link>
      </nav>
    </main>
  );
}

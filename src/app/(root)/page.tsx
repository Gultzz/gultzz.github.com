"use client";

import Link from "next/link";
import { useEffect } from "react";

export default function RootPage() {
  useEffect(() => {
    const preferred = navigator.language?.toLowerCase().startsWith("en")
      ? "/en/"
      : "/pt/";
    window.location.replace(preferred);
  }, []);

  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/pt/" />
      <main className="redirect-page">
        <p className="redirect-page__eyebrow">
          Gustavo Schultz · Fullstack Developer
        </p>
        <h1 className="redirect-page__title">
          Redirecionando para o portfólio
        </h1>
        <div className="redirect-page__links">
          <Link href="/pt/" prefetch={false} className="redirect-page__link">
            Versão em português →
          </Link>
          <Link
            href="/en/"
            prefetch={false}
            lang="en"
            className="redirect-page__link"
          >
            English version →
          </Link>
        </div>
      </main>
    </>
  );
}

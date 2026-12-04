import type { Metadata, Viewport } from "next";
import { rootLocaleRedirectScript } from "../../lib/intro";
import { siteName, siteUrl } from "../../lib/site";
import { themeInitScript } from "../../lib/theme";
import "../../styles/tokens.css";
import "../../styles/base.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: `${siteName} — Gustavo Schultz`,
  description:
    "Portfólio bilíngue e dossiê de engenharia de Gustavo Schultz, Desenvolvedor Fullstack.",
  alternates: {
    canonical: "/pt/",
    languages: {
      "pt-BR": "/pt/",
      en: "/en/",
      "x-default": "/pt/",
    },
  },
  robots: { index: false, follow: true },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.ico" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark light" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          dangerouslySetInnerHTML={{ __html: rootLocaleRedirectScript }}
        />
        <noscript>
          <meta httpEquiv="refresh" content="0;url=/pt/" />
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}

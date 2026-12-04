import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Poppins,
} from "next/font/google";
import { notFound } from "next/navigation";
import {
  getPortfolio,
  isLocale,
  locales,
  type Locale,
} from "../../data/portfolio";
import { introInitScript } from "../../lib/intro";
import { searchVerification, siteName, siteUrl } from "../../lib/site";
import { themeInitScript } from "../../lib/theme";
import { Providers } from "../providers";
import "../../styles/tokens.css";
import "../../styles/base.css";
import "../../styles/motion.css";
import "../../styles/ui.css";
import "../../styles/layout.css";
import "../../styles/sections.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const dynamicParams = false;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark light",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#121212" },
  ],
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const data = getPortfolio(locale);
  const title = `${data.name} — ${data.position}`;
  const description = data.about.paragraphs[0];
  const socialImage = `/${locale}/opengraph-image`;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    applicationName: siteName,
    authors: [{ name: data.name, url: data.contacts.linkedin.href }],
    creator: data.name,
    publisher: data.name,
    category: "technology",
    referrer: "strict-origin-when-cross-origin",
    formatDetection: { email: false, address: false, telephone: false },
    alternates: {
      canonical: `/${locale}/`,
      languages: {
        "pt-BR": "/pt/",
        en: "/en/",
        "x-default": "/pt/",
      },
    },
    openGraph: {
      title,
      description,
      type: "profile",
      firstName: data.firstName,
      lastName: data.lastName,
      username: data.username,
      locale: data.lang,
      alternateLocale: locale === "pt" ? "en" : "pt_BR",
      url: `/${locale}/`,
      siteName,
      images: [{ url: socialImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.ico",
      apple: "/favicon.svg",
    },
    manifest: "/manifest.json",
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        "max-snippet": -1,
        "max-image-preview": "large",
        "max-video-preview": -1,
      },
    },
    verification: {
      ...(searchVerification.google
        ? { google: searchVerification.google }
        : {}),
      ...(searchVerification.bing
        ? { other: { "msvalidate.01": searchVerification.bing } }
        : {}),
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale: localeParam } = await params;
  if (!isLocale(localeParam)) notFound();
  const locale = localeParam as Locale;

  return (
    <html
      lang={locale === "pt" ? "pt-BR" : "en"}
      className={`${poppins.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark light" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: introInitScript }} />
        <noscript>
          <style>{".intro-splash{display:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

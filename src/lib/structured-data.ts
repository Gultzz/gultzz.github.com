import type { Portfolio } from "../data/portfolio";
import { siteName, siteUrl } from "./site";

export function buildStructuredData(data: Portfolio) {
  const pageUrl = `${siteUrl}/${data.locale}/`;
  const personId = `${siteUrl}/#person`;
  const websiteId = `${siteUrl}/#website`;
  const portraitUrl = `${siteUrl}/gustavo-schultz.webp`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: siteUrl,
        name: siteName,
        alternateName: `${data.name} — ${data.position}`,
        inLanguage: ["pt-BR", "en"],
      },
      {
        "@type": "ProfilePage",
        "@id": `${pageUrl}#profile-page`,
        url: pageUrl,
        name: `${data.name} — ${data.position}`,
        description: data.about.paragraphs[0],
        inLanguage: data.lang,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        primaryImageOfPage: portraitUrl,
      },
      {
        "@type": "Person",
        "@id": personId,
        name: data.name,
        givenName: data.firstName,
        familyName: data.lastName,
        url: pageUrl,
        image: portraitUrl,
        jobTitle: data.position,
        description: data.about.paragraphs[0],
        email: data.contacts.email.href,
        telephone: data.contacts.phone.href.replace("tel:", ""),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Pinhais",
          addressRegion: "PR",
          addressCountry: "BR",
        },
        worksFor: {
          "@type": "Organization",
          name: "IATec",
        },
        sameAs: [data.contacts.github.href, data.contacts.linkedin.href],
        knowsAbout: data.coreStack,
      },
    ],
  };
}

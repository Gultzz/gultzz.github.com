import { siteUrl } from "../../lib/site";

export const dynamic = "force-static";

export function GET() {
  const content = `# Gustavo Schultz

> Official bilingual portfolio and engineering profile of Gustavo Schultz, a Brazilian Fullstack Developer based in Pinhais, Paraná, Brazil.

## Canonical profiles

- [Português](${siteUrl}/pt/): Perfil profissional completo em português.
- [English](${siteUrl}/en/): Full professional profile in English.

## Professional information

- Role: Fullstack Developer (~5 years of production experience)
- Core technologies: React, Next.js, Angular, React Native, Expo, TypeScript, JavaScript, C# (.NET 8), NestJS, Node.js, Express, NgRx, RxJS, Skia, Reanimated, MongoDB, MySQL.
- Experience: IATec (05/2025 — Present), EGS Sistemas (10/2023 — 05/2025), Firedev IT (11/2021 — 07/2023).
- Featured project: Boodfy (https://boodfy.com) — offline-first PDF reader & Active Study Mode for Android and Windows with 4-color highlights, linked notebook chips, and quizzes/Cloze Cards (offline engine or BYOK AI / Ollama).
- Languages: Portuguese (Native), English (B2 — EF SET Certified).
- GitHub: https://github.com/Gultzz
- LinkedIn: https://www.linkedin.com/in/gustavo-schultz-cruz/
- Email: gustavo.schulr@gmail.com

## Machine-readable resources

- [XML sitemap](${siteUrl}/sitemap.xml)
- [Robots policy](${siteUrl}/robots.txt)
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}

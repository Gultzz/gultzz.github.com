import { notFound } from "next/navigation";
import { HalftoneFooter } from "../../components/layout/halftone-footer";
import { TopNavBar } from "../../components/layout/top-nav-bar";
import { AsciiAtmosphereCanvas } from "../../components/motion/ascii-atmosphere-canvas";
import { IntroSplash } from "../../components/motion/intro-splash";
import { ScrollProgressBar } from "../../components/motion/scroll-progress-bar";
import { AboutSection } from "../../components/sections/about/about-section";
import { ExperienceSection } from "../../components/sections/experience/experience-section";
import { HeroSection } from "../../components/sections/hero/hero-section";
import { ProjectsSection } from "../../components/sections/projects/projects-section";
import { SkillsSection } from "../../components/sections/skills/skills-section";
import { SkipLink } from "../../components/ui/skip-link";
import { getPortfolio, isLocale } from "../../data/portfolio";
import { buildStructuredData } from "../../lib/structured-data";

export default async function PortfolioPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const data = getPortfolio(locale);
  const structuredData = buildStructuredData(data);

  return (
    <>
      <IntroSplash
        firstName={data.firstName}
        lastName={data.lastName}
        position={data.position}
      />
      <SkipLink label={data.actions.skipToContent} targetId="content" />
      <ScrollProgressBar />
      <AsciiAtmosphereCanvas />

      <div className="portfolio-layer">
        <TopNavBar data={data} />

        <main id="content" tabIndex={-1}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
            }}
          />
          <HeroSection data={data} />
          <AboutSection data={data} />
          <ExperienceSection data={data} />
          <SkillsSection data={data} />
          <ProjectsSection data={data} />
        </main>

        <HalftoneFooter data={data} />
      </div>
    </>
  );
}

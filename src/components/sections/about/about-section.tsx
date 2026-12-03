import type { Portfolio } from "../../../data/portfolio";
import { BracketFrame } from "../../motion/bracket-frame";
import { ScrollWordsReveal } from "../../motion/scroll-words-reveal";
import { SectionHeader } from "../../ui/section-header";
import { DomainPillars } from "./domain-pillars";
import { EngineeringDossier } from "./engineering-dossier";

interface AboutSectionProps {
  data: Portfolio;
}

export function AboutSection({ data }: AboutSectionProps) {
  const [leadParagraph, ...restParagraphs] = data.about.paragraphs;

  return (
    <section
      id="about"
      className="portfolio-section"
      aria-labelledby="about-title"
    >
      <div className="container">
        <SectionHeader
          index={data.about.index}
          title={data.about.title}
          id="about-title"
          description={data.about.subtitle}
        />

        <div className="about-grid">
          <BracketFrame className="about-frame">
            <div className="about-narrative">
              {leadParagraph ? (
                <ScrollWordsReveal
                  as="p"
                  text={leadParagraph}
                  className="about-narrative__lead"
                  staggerMs={20}
                />
              ) : null}
              {restParagraphs.map((paragraph) => (
                <ScrollWordsReveal
                  key={paragraph}
                  as="p"
                  text={paragraph}
                  className="about-narrative__body"
                  staggerMs={14}
                />
              ))}
            </div>
          </BracketFrame>

          <EngineeringDossier
            title={data.about.dossierTitle}
            dossier={data.about.dossier}
            opensNewWindow={data.accessibility.opensNewWindow}
          />
        </div>

        <DomainPillars pillars={data.about.pillars} />
      </div>
    </section>
  );
}

import { ChevronDown } from "lucide-react";
import type { CSSProperties } from "react";
import type { Portfolio } from "../../../data/portfolio";
import { DecryptedHoverText } from "../../motion/decrypted-hover-text";
import { TechBlueprintName } from "../../motion/tech-blueprint-name";
import { HeroActions } from "./hero-actions";
import { PortraitStage } from "./portrait-stage";
import { StackMarquee } from "./stack-marquee";

interface HeroSectionProps {
  data: Portfolio;
}

export function HeroSection({ data }: HeroSectionProps) {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p
              className="hero-eyebrow hero-stagger"
              style={{ "--stagger": 0 } as CSSProperties}
            >
              <span className="hero-eyebrow__accent">{data.headlineLead}</span>
            </p>

            <TechBlueprintName
              firstName={data.firstName}
              lastName={data.lastName}
            />

            <DecryptedHoverText
              as="p"
              text={data.position}
              className="hero-role-sub hero-stagger"
              hoverRadius={115}
            />

            <p
              className="hero-intro hero-stagger"
              style={{ "--stagger": 2 } as CSSProperties}
            >
              {data.intro}
            </p>

            <HeroActions data={data} />

            <dl
              className="hero-facts hero-stagger"
              style={{ "--stagger": 4 } as CSSProperties}
            >
              {data.heroFacts.map((fact) => (
                <div className="hero-fact" key={fact.label}>
                  <dt className="hero-fact__label">{fact.label}</dt>
                  <dd className="hero-fact__value">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <PortraitStage
            alt={data.accessibility.portraitAlt}
            position={data.position}
            monogram={data.monogram}
          />
        </div>

        <StackMarquee
          items={data.coreStack}
          ariaLabel={data.accessibility.stackLabel}
          pauseLabel={data.actions.pauseMotion}
          playLabel={data.actions.playMotion}
          shortPause={data.locale === "pt" ? "Pausar" : "Pause"}
          shortPlay={data.locale === "pt" ? "Retomar" : "Play"}
        />
      </div>

      <a href="#about" className="hero-scroll-cue" aria-label={data.nav.about}>
        <ChevronDown
          size={24}
          strokeWidth={1.75}
          className="hero-scroll-cue__icon"
          aria-hidden="true"
        />
      </a>
    </section>
  );
}

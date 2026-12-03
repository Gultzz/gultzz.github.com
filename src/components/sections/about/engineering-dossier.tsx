import { ArrowUpRight } from "lucide-react";
import type { Portfolio } from "../../../data/portfolio";
import { BracketFrame } from "../../motion/bracket-frame";
import { Reveal } from "../../motion/reveal";

interface EngineeringDossierProps {
  title: string;
  dossier: Portfolio["about"]["dossier"];
  opensNewWindow: string;
}

export function EngineeringDossier({
  title,
  dossier,
  opensNewWindow,
}: EngineeringDossierProps) {
  return (
    <Reveal direction="right" delay={0.08} className="dossier-reveal">
      <BracketFrame as="aside" className="dossier-card">
        <h3 className="dossier-card__title">{title}</h3>
        <dl className="dossier-list">
          <div className="dossier-row">
            <dt>{dossier.focusLabel}</dt>
            <dd>{dossier.focusValue}</dd>
          </div>
          <div className="dossier-row">
            <dt>{dossier.locationLabel}</dt>
            <dd>{dossier.locationValue}</dd>
          </div>
          <div className="dossier-row">
            <dt>{dossier.personalityLabel}</dt>
            <dd>
              <a
                href={dossier.personalityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-link"
                aria-label={`${dossier.personalityValue}, ${opensNewWindow}`}
              >
                <span>{dossier.personalityValue}</span>
                <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
              </a>
            </dd>
          </div>
          <div className="dossier-row">
            <dt>{dossier.languagesLabel}</dt>
            <dd>
              {dossier.portuguese}
              <br />
              {dossier.english}
            </dd>
          </div>
        </dl>
      </BracketFrame>
    </Reveal>
  );
}

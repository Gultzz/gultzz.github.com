import { ArrowUpRight } from "lucide-react";
import type { Portfolio } from "../../../data/portfolio";
import { BracketFrame } from "../../motion/bracket-frame";
import { Reveal } from "../../motion/reveal";

interface LanguagesPanelProps {
  data: Portfolio;
}

export function LanguagesPanel({ data }: LanguagesPanelProps) {
  return (
    <Reveal direction="left">
      <BracketFrame className="supplemental-panel">
        <h3 className="supplemental-panel__title">
          {data.skills.languagesTitle}
        </h3>
        <div className="languages-list">
          <div className="language-item">
            <div className="language-item__info">
              <span className="language-item__code" aria-hidden="true">
                PT
              </span>
              <div>
                <span className="language-item__name">
                  {data.skills.portugueseLabel}
                </span>
                <span className="language-item__level">
                  {data.skills.portugueseLevel}
                </span>
              </div>
            </div>
          </div>

          <div className="language-item">
            <div className="language-item__info">
              <span className="language-item__code" aria-hidden="true">
                EN
              </span>
              <div>
                <span className="language-item__name">
                  {data.skills.englishLabel}
                </span>
                <span className="language-item__level">
                  {data.skills.englishLevel}
                </span>
              </div>
            </div>

            <a
              href={data.efSetCertificateUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-link"
              aria-label={`${data.skills.certificateAction}, ${data.accessibility.opensNewWindow}`}
            >
              <span>{data.skills.certificateAction}</span>
              <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
            </a>
          </div>
        </div>
      </BracketFrame>
    </Reveal>
  );
}

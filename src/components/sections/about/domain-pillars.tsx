import { Layers, Server, Smartphone } from "lucide-react";
import type { DomainPillar } from "../../../data/types";
import { BracketFrame } from "../../motion/bracket-frame";
import { Reveal } from "../../motion/reveal";
import { Badge } from "../../ui/badge";

interface DomainPillarsProps {
  pillars: readonly DomainPillar[];
}

const iconByKey = {
  web: Layers,
  mobile: Smartphone,
  backend: Server,
} as const;

export function DomainPillars({ pillars }: DomainPillarsProps) {
  return (
    <div className="pillars-grid">
      {pillars.map((pillar, idx) => {
        const Icon = iconByKey[pillar.icon];
        return (
          <Reveal key={pillar.id} direction="up" delay={idx * 0.08}>
            <BracketFrame as="article" className="pillar-card">
              <div className="pillar-card__head">
                <Icon
                  size={22}
                  strokeWidth={1.8}
                  className="pillar-card__icon"
                  aria-hidden="true"
                />
                <h3 className="pillar-card__title">{pillar.title}</h3>
              </div>
              <p className="pillar-card__desc">{pillar.description}</p>
              <ul className="pillar-card__tags" role="list">
                {pillar.highlights.map((item) => (
                  <li key={item}>
                    <Badge>{item}</Badge>
                  </li>
                ))}
              </ul>
            </BracketFrame>
          </Reveal>
        );
      })}
    </div>
  );
}

import { BracketFrame } from "../../motion/bracket-frame";
import { Reveal } from "../../motion/reveal";

interface SoftSkillsStripProps {
  title: string;
  items: readonly string[];
}

export function SoftSkillsStrip({ title, items }: SoftSkillsStripProps) {
  return (
    <Reveal direction="right" delay={0.08}>
      <BracketFrame className="supplemental-panel">
        <h3 className="supplemental-panel__title">{title}</h3>
        <ul className="soft-skills-list" role="list">
          {items.map((item) => (
            <li key={item} className="soft-skill-tag">
              {item}
            </li>
          ))}
        </ul>
      </BracketFrame>
    </Reveal>
  );
}

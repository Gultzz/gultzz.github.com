"use client";

import { Award } from "lucide-react";
import { m, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";
import type { Locale, SkillDefinition } from "../../../data/types";
import { SKILL_ICON_MAP, TECH_ICONS, TechIcon } from "../../ui/tech-icons";

interface SkillCardProps {
  skill: SkillDefinition;
  locale: Locale;
  categoryLabel: string;
  labels: {
    years: string;
    year: string;
    level: string;
    certificate: string;
  };
}

export function SkillCard({
  skill,
  locale,
  categoryLabel,
  labels,
}: SkillCardProps) {
  const reduced = useReducedMotion();
  const displayName =
    locale === "pt" && skill.ptName ? skill.ptName : skill.name;
  const yearUnit = skill.years === 1 ? labels.year : labels.years;
  const formattedYears =
    locale === "pt"
      ? String(skill.years).replace(".", ",")
      : String(skill.years);

  const iconKey = SKILL_ICON_MAP[skill.id] ?? "programming-logic";
  const spec = TECH_ICONS[iconKey];

  return (
    <m.li
      layout={!reduced}
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      className="skill-cell"
      style={
        {
          "--skill-brand-dark": spec.darkHex,
          "--skill-brand-light": spec.lightHex,
        } as CSSProperties
      }
    >
      <span className="skill-cell__cross" aria-hidden="true" />
      <span className="skill-cell__glow" aria-hidden="true" />

      <div className="skill-cell__main">
        <span className="skill-cell__logo-wrap">
          <TechIcon skillId={skill.id} size={32} className="skill-cell__svg" />
        </span>

        <div className="skill-cell__text">
          <h3 className="skill-cell__name">{displayName}</h3>
          <span className="skill-cell__meta">
            <span>{categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>
              {formattedYears} {yearUnit}
            </span>
          </span>
        </div>
      </div>

      {skill.certificate ? (
        <span
          className="skill-cell__cert"
          title={labels.certificate}
          aria-label={labels.certificate}
        >
          <Award size={13} strokeWidth={2.2} aria-hidden="true" />
          <span>LinkedIn</span>
        </span>
      ) : null}
    </m.li>
  );
}

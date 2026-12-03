"use client";

import {
  m,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import type { ExperienceItem } from "../../../data/types";
import { BracketFrame } from "../../motion/bracket-frame";
import { Badge } from "../../ui/badge";

interface ExperienceCardProps {
  item: ExperienceItem;
  index: number;
  currentBadge: string;
  stackLabel: string;
}

export function ExperienceCard({
  item,
  index,
  currentBadge,
  stackLabel,
}: ExperienceCardProps) {
  const prefersReduced = useReducedMotion();
  const itemRef = useRef<HTMLDivElement>(null);
  const reached = useInView(itemRef, {
    margin: "-32% 0px -32% 0px",
    once: false,
  });

  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start 94%", "start 46%"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
    mass: 0.4,
  });

  const y = useTransform(smooth, [0, 1], [36, 0]);
  const rotateX = useTransform(smooth, [0, 1], [8, 0]);
  const scale = useTransform(smooth, [0, 1], [0.97, 1]);
  const opacity = useTransform(smooth, [0, 0.72], [0.22, 1]);

  return (
    <div
      ref={itemRef}
      className="experience-item"
      data-current={item.isCurrent ? "true" : "false"}
      data-reached={reached ? "true" : "false"}
    >
      <span className="experience-card__marker" aria-hidden="true">
        <span className="experience-card__marker-pulse" />
      </span>

      <div className="experience-item__top">
        <span className="experience-card__step" aria-hidden="true">
          {String(index + 1).padStart(2, "0")}
        </span>
        <time className="experience-card__period">{item.period}</time>
        {item.isCurrent ? <Badge tone="accent">{currentBadge}</Badge> : null}
      </div>

      <div style={{ perspective: 1100 }}>
        <m.div
          style={
            prefersReduced
              ? undefined
              : { y, rotateX, scale, opacity, transformOrigin: "50% 0%" }
          }
        >
          <BracketFrame as="article" className="experience-card">
            <div className="experience-card__layout">
              <header className="experience-card__meta">
                <h3 className="experience-card__company">{item.company}</h3>
                <span className="experience-card__type">{item.companyType}</span>
                <p className="experience-card__role">{item.role}</p>
              </header>

              <div className="experience-card__body">
                <ul className="experience-card__list" role="list">
                  {item.items.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                <ul
                  className="experience-card__tech"
                  role="list"
                  aria-label={`${stackLabel} — ${item.company}`}
                >
                  {item.technologies.map((tech) => (
                    <li key={tech}>
                      <Badge className="experience-tech-badge">{tech}</Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </BracketFrame>
        </m.div>
      </div>
    </div>
  );
}

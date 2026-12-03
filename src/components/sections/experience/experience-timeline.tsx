"use client";

import {
  m,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import type { ExperienceItem } from "../../../data/types";
import { ExperienceCard } from "./experience-card";

interface ExperienceTimelineProps {
  items: readonly ExperienceItem[];
  currentBadge: string;
  stackLabel: string;
}

/**
 * Scroll-driven vertical experience timeline with a live spring-interpolated
 * luminous progress beam and traveling energy beacon synced to viewport scroll.
 */
export function ExperienceTimeline({
  items,
  currentBadge,
  stackLabel,
}: ExperienceTimelineProps) {
  const prefersReduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 68%", "end 62%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.35,
  });

  const beaconTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);
  const beaconOpacity = useTransform(smoothProgress, [0, 0.04, 0.96, 1], [0.35, 1, 1, 0.75]);

  return (
    <div ref={timelineRef} className="timeline">
      <div className="timeline-spine" aria-hidden="true">
        <m.span
          className="timeline-spine__fill"
          style={
            prefersReduced
              ? { scaleY: 1 }
              : { scaleY: smoothProgress, transformOrigin: "top" }
          }
        />
        {!prefersReduced ? (
          <m.span
            className="timeline-spine__beacon"
            style={{ top: beaconTop, opacity: beaconOpacity }}
          />
        ) : null}
      </div>

      {items.map((item, idx) => (
        <ExperienceCard
          key={item.id}
          item={item}
          index={idx}
          currentBadge={currentBadge}
          stackLabel={stackLabel}
        />
      ))}
    </div>
  );
}

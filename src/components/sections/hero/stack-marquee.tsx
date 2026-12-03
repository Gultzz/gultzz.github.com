"use client";

import { useAmbientMotion } from "../../motion/motion-context";
import { MotionToggle } from "../../ui/motion-toggle";

interface StackMarqueeProps {
  items: readonly string[];
  ariaLabel: string;
  pauseLabel: string;
  playLabel: string;
  shortPause: string;
  shortPlay: string;
}

export function StackMarquee({
  items,
  ariaLabel,
  pauseLabel,
  playLabel,
  shortPause,
  shortPlay,
}: StackMarqueeProps) {
  const { paused } = useAmbientMotion();

  return (
    <div className="stack-marquee-bar">
      <div
        className="stack-marquee"
        data-paused={paused}
        role="region"
        aria-label={ariaLabel}
      >
        <div className="stack-marquee__track">
          <ul className="stack-marquee__group" role="list">
            {items.map((tech) => (
              <li key={tech} className="stack-marquee__chip">
                <span className="stack-marquee__sep" aria-hidden="true">
                  /
                </span>
                <span>{tech}</span>
              </li>
            ))}
          </ul>
          <ul className="stack-marquee__group" aria-hidden="true">
            {items.map((tech) => (
              <li key={`dup-${tech}`} className="stack-marquee__chip">
                <span className="stack-marquee__sep">/</span>
                <span>{tech}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <MotionToggle
        pauseLabel={pauseLabel}
        playLabel={playLabel}
        shortPause={shortPause}
        shortPlay={shortPlay}
      />
    </div>
  );
}

"use client";

import { Pause, Play } from "lucide-react";
import { useAmbientMotion } from "../motion/motion-context";

interface MotionToggleProps {
  pauseLabel: string;
  playLabel: string;
  shortPause: string;
  shortPlay: string;
}

export function MotionToggle({
  pauseLabel,
  playLabel,
  shortPause,
  shortPlay,
}: MotionToggleProps) {
  const { paused, prefersReduced, togglePaused } = useAmbientMotion();

  if (prefersReduced) {
    return null;
  }

  return (
    <button
      type="button"
      className="motion-control"
      onClick={togglePaused}
      aria-label={paused ? playLabel : pauseLabel}
    >
      {paused ? (
        <Play size={14} strokeWidth={2} aria-hidden="true" />
      ) : (
        <Pause size={14} strokeWidth={2} aria-hidden="true" />
      )}
      <span aria-hidden="true">{paused ? shortPlay : shortPause}</span>
    </button>
  );
}

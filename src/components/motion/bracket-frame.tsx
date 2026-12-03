"use client";

import type { PointerEvent, ReactNode } from "react";

interface BracketFrameProps {
  children: ReactNode;
  className?: string;
  as?: "article" | "div" | "aside";
}

export function BracketFrame({
  children,
  className = "",
  as = "div",
}: BracketFrameProps) {
  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    target.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  const Component = as;

  return (
    <Component
      className={`bracket-frame ${className}`.trim()}
      onPointerMove={handlePointerMove}
    >
      <span className="bracket-frame__corner bracket-frame__corner--tl" aria-hidden="true" />
      <span className="bracket-frame__corner bracket-frame__corner--tr" aria-hidden="true" />
      <span className="bracket-frame__corner bracket-frame__corner--bl" aria-hidden="true" />
      <span className="bracket-frame__corner bracket-frame__corner--br" aria-hidden="true" />
      <div className="bracket-frame__content">{children}</div>
    </Component>
  );
}

import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  tone?: "default" | "accent" | "cobalt";
  className?: string;
}

export function Badge({
  children,
  tone = "default",
  className = "",
}: BadgeProps) {
  const toneClass = tone === "default" ? "" : `badge--${tone}`;
  return (
    <span className={`badge ${toneClass} ${className}`.trim()}>{children}</span>
  );
}

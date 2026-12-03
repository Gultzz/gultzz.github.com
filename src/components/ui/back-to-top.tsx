"use client";

import { ArrowUp } from "lucide-react";

interface BackToTopProps {
  label: string;
}

export function BackToTop({ label }: BackToTopProps) {
  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <button type="button" className="back-to-top" onClick={scrollToTop}>
      <ArrowUp size={15} strokeWidth={1.85} aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

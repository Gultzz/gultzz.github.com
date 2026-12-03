"use client";

import { m, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

interface ScrollWordsRevealProps {
  text: string;
  as?: "h2" | "p" | "span";
  id?: string;
  className?: string;
  staggerMs?: number;
}

export function ScrollWordsReveal({
  text,
  as = "p",
  id,
  className = "",
  staggerMs = 26,
}: ScrollWordsRevealProps) {
  const reduced = useReducedMotion();
  const triggerRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(triggerRef, { once: true, amount: "some" });
  const Component = as;

  if (reduced) {
    return (
      <Component id={id} className={className}>
        {text}
      </Component>
    );
  }

  const words = text.split(" ");

  return (
    <Component id={id} className={className}>
      <span className="visually-hidden">{text}</span>
      <span ref={triggerRef} className="reveal-words__wrap" aria-hidden="true">
        {words.map((word, index) => (
          <span key={`${word}-${index}`}>
            <span className="reveal-words__clip">
              <m.span
                className="reveal-words__word"
                initial={{ y: "105%", opacity: 0.01 }}
                animate={
                  isInView
                    ? { y: "0%", opacity: 1 }
                    : { y: "105%", opacity: 0.01 }
                }
                transition={{
                  duration: 0.48,
                  delay: Math.min(index * (staggerMs / 1000), 0.48),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {word}
              </m.span>
            </span>
            {index < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </Component>
  );
}

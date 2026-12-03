"use client";

import { useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useAmbientMotion } from "./motion-context";

const CIPHER_CHARS = "01/<>{}[]#*+:=~^&$@GS";

interface DecryptedHoverTextProps {
  text: string;
  as?: "p" | "span";
  className?: string;
  hoverRadius?: number;
}

/**
 * Proximity-radius decrypted / cipher hover text inspired by pedrolcs.com's hero subtitle.
 * Sweeping the pointer across the line scrambles nearby characters within `hoverRadius`
 * while keeping fixed per-character glyph slots so layout never shifts by even 1px.
 */
export function DecryptedHoverText({
  text,
  as = "p",
  className = "",
  hoverRadius = 105,
}: DecryptedHoverTextProps) {
  const prefersReduced = useReducedMotion();
  const { paused } = useAmbientMotion();
  const Component = as;
  const containerRef = useRef<HTMLSpanElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const timersRef = useRef<Map<number, number>>(new Map());
  const [scrambled, setScrambled] = useState<Record<number, string>>({});

  const words = useMemo(() => {
    const out: { word: string; startIndex: number }[] = [];
    let cursor = 0;
    for (const part of text.split(" ")) {
      out.push({ word: part, startIndex: cursor });
      cursor += part.length + 1;
    }
    return out;
  }, [text]);

  const scrambleChar = useCallback(
    (index: number) => {
      if (prefersReduced || paused) return;
      const existing = timersRef.current.get(index);
      if (existing) window.clearTimeout(existing);

      let step = 0;
      const maxSteps = 5 + (index % 3);

      const tick = () => {
        if (step >= maxSteps) {
          timersRef.current.delete(index);
          setScrambled((prev) => {
            if (!(index in prev)) return prev;
            const next = { ...prev };
            delete next[index];
            return next;
          });
          return;
        }
        const glyph =
          CIPHER_CHARS[Math.floor(Math.random() * CIPHER_CHARS.length)];
        setScrambled((prev) => ({ ...prev, [index]: glyph }));
        step += 1;
        const id = window.setTimeout(tick, 44 + step * 10);
        timersRef.current.set(index, id);
      };

      tick();
    },
    [prefersReduced, paused],
  );

  // Clean sequential decrypt entrance once mounted
  useEffect(() => {
    if (prefersReduced || paused) return;
    const introTimers: number[] = [];
    for (let i = 0; i < text.length; i += 1) {
      if (text[i] === " ") continue;
      const id = window.setTimeout(() => scrambleChar(i), 220 + i * 24);
      introTimers.push(id);
    }
    const activeTimers = timersRef.current;
    return () => {
      for (const id of introTimers) window.clearTimeout(id);
      for (const id of activeTimers.values()) window.clearTimeout(id);
      activeTimers.clear();
    };
  }, [text, prefersReduced, paused, scrambleChar]);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLSpanElement>) => {
      if (event.pointerType !== "mouse" || prefersReduced || paused) return;
      const px = event.clientX;
      const py = event.clientY;

      for (let i = 0; i < charRefs.current.length; i += 1) {
        const el = charRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.5;
        const cy = rect.top + rect.height * 0.5;
        const dist = Math.hypot(px - cx, py - cy);
        if (dist <= hoverRadius && !timersRef.current.has(i)) {
          scrambleChar(i);
        }
      }
    },
    [hoverRadius, prefersReduced, paused, scrambleChar],
  );

  if (prefersReduced) {
    return <Component className={className}>{text}</Component>;
  }

  return (
    <Component className={`decrypted-text ${className}`.trim()}>
      <span className="visually-hidden">{text}</span>
      <span
        ref={containerRef}
        className="decrypted-text__track"
        aria-hidden="true"
        onPointerMove={handlePointerMove}
      >
        {words.map(({ word, startIndex }, wIdx) => (
          <span key={`${word}-${startIndex}`}>
            <span className="decrypted-text__word">
              {word.split("").map((ch, cIdx) => {
                const idx = startIndex + cIdx;
                const activeGlyph = scrambled[idx];
                const isActive = activeGlyph !== undefined;

                return (
                  <span
                    key={idx}
                    ref={(el) => {
                      charRefs.current[idx] = el;
                    }}
                    className={`decrypted-text__char${isActive ? " is-scrambling" : ""}`}
                  >
                    <span className="decrypted-text__measure">{ch}</span>
                    <span className="decrypted-text__glyph">
                      {isActive ? activeGlyph : ch}
                    </span>
                  </span>
                );
              })}
            </span>
            {wIdx < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    </Component>
  );
}

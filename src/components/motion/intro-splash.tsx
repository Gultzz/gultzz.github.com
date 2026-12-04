"use client";

import type { CSSProperties } from "react";
import { useEffect, useState } from "react";

interface IntroSplashProps {
  firstName: string;
  lastName: string;
  position: string;
}

/**
 * Full-screen zero-flash opening curtain inspired by gabrielcalado.com,
 * elevated with Gustavo Schultz's two-tone Hero typography, 3D masked letter rise,
 * elastic purple dot drop + shockwave ring, precision corner brackets, and dual-blade curtain lift.
 */
export function IntroSplash({
  firstName,
  lastName,
  position,
}: IntroSplashProps) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (document.documentElement.dataset.introSkip === "1") {
      // Defer state update to a microtask-free animation frame to avoid cascading effect warnings
      const id = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(id);
    }

    // Hard safety net: guarantees the intro can never block the portfolio
    const safetyTimer = window.setTimeout(() => setDone(true), 3000);
    return () => window.clearTimeout(safetyTimer);
  }, []);

  if (done) return null;

  const firstChars = [...firstName];
  const lastChars = [...lastName];

  return (
    <div
      className="intro-splash"
      aria-hidden="true"
      onAnimationEnd={(event) => {
        if (event.animationName === "intro-blade-lift") {
          setDone(true);
        }
      }}
    >
      <div className="intro-splash__blade" />

      <div className="intro-splash__curtain">
        <div className="intro-splash__stage">
          <span className="intro-splash__corner intro-splash__corner--tl" />
          <span className="intro-splash__corner intro-splash__corner--tr" />
          <span className="intro-splash__corner intro-splash__corner--bl" />
          <span className="intro-splash__corner intro-splash__corner--br" />

          <p className="intro-splash__word">
            <span className="intro-splash__first">
              {firstChars.map((ch, idx) => (
                <span className="intro-splash__clip" key={`f-${idx}`}>
                  <span
                    className="intro-splash__char"
                    style={{ "--i": idx } as CSSProperties}
                  >
                    {ch}
                  </span>
                </span>
              ))}
            </span>

            <span className="intro-splash__space">{"\u00A0"}</span>

            <span className="intro-splash__last">
              {lastChars.map((ch, idx) => (
                <span className="intro-splash__clip" key={`l-${idx}`}>
                  <span
                    className="intro-splash__char"
                    style={
                      { "--i": firstChars.length + 1 + idx } as CSSProperties
                    }
                  >
                    {ch}
                  </span>
                </span>
              ))}
              <span className="intro-splash__dot-wrap">
                <span className="intro-splash__dot">.</span>
                <span className="intro-splash__ring" />
              </span>
            </span>
          </p>

          <span className="intro-splash__line" />
          <p className="intro-splash__role">{position}</p>
        </div>
      </div>
    </div>
  );
}

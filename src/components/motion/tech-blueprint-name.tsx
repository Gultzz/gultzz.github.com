"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { useAmbientMotion } from "./motion-context";

interface TechBlueprintNameProps {
  firstName: string;
  lastName: string;
}

interface Speck {
  angle: number;
  dist: number;
  size: number;
  kind: 0 | 1 | 2;
  speed: number;
  rot: number;
  phase: number;
}

interface GlyphNode {
  char: string;
  line: 0 | 1;
  isDot: boolean;
  x: number;
  y: number;
  width: number;
  ascent: number;
  descent: number;
  hover: number;
  offsetY: number;
  velY: number;
  introProgress: number;
  specks: Speck[];
}

interface WaveKick {
  index: number;
  triggerAt: number;
  velocity: number;
}

function createSpecks(seed: number, count: number): Speck[] {
  const specks: Speck[] = [];
  let s = seed * 9301 + 49297;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  for (let i = 0; i < count; i += 1) {
    specks.push({
      angle: (i / count) * Math.PI * 2 + rand() * 0.4,
      dist: 0.42 + rand() * 0.58,
      size: 3 + rand() * 5,
      kind: (i % 3) as 0 | 1 | 2,
      speed: (rand() > 0.5 ? 1 : -1) * (0.45 + rand() * 0.9),
      rot: rand() * Math.PI * 2,
      phase: rand() * Math.PI * 2,
    });
  }
  return specks;
}

/**
 * Interactive CAD / Technical Typography Blueprint Hero Name inspired by pedrolcs.com.
 * Hovering any letter dissolves solid typography into a dashed vector outline,
 * Figma-like corner anchor handles, live pixel metrics badge, and orbiting wireframe specks.
 * Clicking a letter launches a cascading spring wave across neighboring characters.
 */
export function TechBlueprintName({
  firstName,
  lastName,
}: TechBlueprintNameProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const { paused } = useAmbientMotion();
  const fullName = `${firstName} ${lastName}.`;

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = Boolean(prefersReduced);
    let width = 0;
    let height = 0;
    let fontSize = 84;
    let lineHeight = 84;
    let glyphs: GlyphNode[] = [];
    let kicks: WaveKick[] = [];
    let hoveredIdx = -1;
    let rafId = 0;
    let inView = true;
    let mountedAt = performance.now();
    let pointerX = -9999;
    let pointerY = -9999;

    const getPalette = () => {
      const cs = getComputedStyle(document.documentElement);
      const isLight =
        document.documentElement.getAttribute("data-theme") === "light";
      return {
        isLight,
        primary: cs.getPropertyValue("--text").trim() || "#ffffff",
        secondary: cs.getPropertyValue("--text-secondary").trim() || "#dadbe6",
        accent: cs.getPropertyValue("--accent").trim() || "#8b3dff",
        accentText: cs.getPropertyValue("--accent-text").trim() || "#b980ff",
        muted: cs.getPropertyValue("--text-muted").trim() || "#a2a2b3",
        line: isLight ? "rgba(18, 18, 18, 0.58)" : "rgba(255, 255, 255, 0.78)",
        box: isLight ? "rgba(124, 58, 237, 0.78)" : "rgba(185, 128, 255, 0.85)",
      };
    };

    let palette = getPalette();

    const measureAndLayout = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(Math.round(rect.width), 260);

      // Size font cleanly to match editorial hero scale across mobile & desktop
      const line2Text = `${lastName}.`;
      const probeSize = 100;
      ctx.font = `700 ${probeSize}px Poppins, system-ui, sans-serif`;
      const maxLineProbe = Math.max(
        ctx.measureText(firstName).width,
        ctx.measureText(line2Text).width,
      );
      const maxFitSize = ((width - 28) / Math.max(maxLineProbe, 1)) * probeSize;
      const maxCap = width < 480 ? 58 : 100;
      fontSize = Math.max(40, Math.min(maxCap, maxFitSize));
      lineHeight = Math.round(fontSize * 0.96);
      const padTop = Math.round(fontSize * 0.22);
      const padBottom = Math.round(fontSize * 0.14);
      height = padTop + lineHeight * 2 + padBottom;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.font = `700 ${fontSize}px Poppins, system-ui, sans-serif`;
      ctx.textBaseline = "alphabetic";
      const tracking = -fontSize * 0.036;

      const lines: readonly { text: string; line: 0 | 1 }[] = [
        { text: firstName, line: 0 },
        { text: line2Text, line: 1 },
      ];

      const prevState = glyphs;
      const next: GlyphNode[] = [];
      let globalIdx = 0;

      for (const { text, line } of lines) {
        let cursorX = 8;
        const baselineY = padTop + fontSize * 0.84 + line * lineHeight;

        for (let i = 0; i < text.length; i += 1) {
          const char = text[i];
          const m = ctx.measureText(char);
          const charWidth = m.width;
          const ascent = m.actualBoundingBoxAscent || fontSize * 0.72;
          const descent = m.actualBoundingBoxDescent || fontSize * 0.14;
          const prev = prevState[globalIdx];

          next.push({
            char,
            line,
            isDot: line === 1 && i === text.length - 1 && char === ".",
            x: cursorX,
            y: baselineY,
            width: charWidth,
            ascent,
            descent,
            hover: prev?.hover ?? 0,
            offsetY: prev?.offsetY ?? 0,
            velY: prev?.velY ?? 0,
            introProgress: reduced ? 1 : (prev?.introProgress ?? 0),
            specks: prev?.specks ?? createSpecks(globalIdx + 7, 13),
          });

          cursorX += charWidth + tracking;
          globalIdx += 1;
        }
      }

      glyphs = next;
    };

    const hitTest = (x: number, y: number): number => {
      for (let i = 0; i < glyphs.length; i += 1) {
        const g = glyphs[i];
        const padX = 5;
        const padY = 8;
        const left = g.x - padX;
        const right = g.x + g.width + padX;
        const top = g.y - g.ascent - padY;
        const bottom = g.y + g.descent + padY;
        if (x >= left && x <= right && y >= top && y <= bottom) {
          return i;
        }
      }
      return -1;
    };

    const drawBlueprintOverlay = (
      g: GlyphNode,
      strength: number,
      timeSec: number,
      cyOffset: number,
    ) => {
      const boxPadX = 6;
      const boxPadY = 6;
      const bx = g.x - boxPadX;
      const by = g.y - g.ascent - boxPadY + cyOffset;
      const bw = g.width + boxPadX * 2;
      const bh = g.ascent + g.descent + boxPadY * 2;
      const cx = bx + bw * 0.5;
      const cy = by + bh * 0.5;

      ctx.save();
      ctx.globalAlpha = strength;

      // Subtle dashed architectural bounding frame
      ctx.strokeStyle = palette.box;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 3]);
      ctx.lineDashOffset = -timeSec * 16;
      ctx.strokeRect(bx, by, bw, bh);

      // Solid 4 corner anchor handles (Figma/CAD vector handles)
      ctx.setLineDash([]);
      const hSize = 5;
      ctx.fillStyle = palette.primary;
      ctx.strokeStyle = palette.accent;
      ctx.lineWidth = 1.25;
      const corners: [number, number][] = [
        [bx, by],
        [bx + bw, by],
        [bx, by + bh],
        [bx + bw, by + bh],
      ];
      for (const [hx, hy] of corners) {
        ctx.fillRect(hx - hSize / 2, hy - hSize / 2, hSize, hSize);
        ctx.strokeRect(hx - hSize / 2, hy - hSize / 2, hSize, hSize);
      }

      // Precision metric readout above top-left corner
      ctx.font = `600 10px "JetBrains Mono", ui-monospace, monospace`;
      ctx.textBaseline = "bottom";
      ctx.fillStyle = palette.accentText;
      const label = `${Math.round(g.ascent)}px · ${g.char}`;
      ctx.fillText(label, bx, by - 5);

      // Orbiting technical specks & micro L-brackets around hovered letter
      const maxR = Math.max(bw, bh) * 0.62;
      for (let i = 0; i < g.specks.length; i += 1) {
        const sp = g.specks[i];
        const a = sp.angle + timeSec * sp.speed;
        const pulse = 0.92 + Math.sin(timeSec * 3.1 + sp.phase) * 0.14;
        const r = maxR * (0.68 + sp.dist * 0.52) * pulse * (0.65 + strength * 0.35);
        const sx = cx + Math.cos(a) * r;
        const sy = cy + Math.sin(a) * r;

        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(sp.rot + timeSec * sp.speed * 0.9);
        ctx.strokeStyle = i % 3 === 0 ? palette.accent : palette.line;
        ctx.fillStyle = i % 3 === 0 ? palette.accent : palette.line;
        ctx.lineWidth = 1.15;

        if (sp.kind === 0) {
          // Tiny corner L-bracket fragment
          const s = sp.size;
          ctx.beginPath();
          ctx.moveTo(-s * 0.5, s * 0.5);
          ctx.lineTo(-s * 0.5, -s * 0.5);
          ctx.lineTo(s * 0.5, -s * 0.5);
          ctx.stroke();
        } else if (sp.kind === 1) {
          // Micro square pixel speck
          const s = sp.size * 0.55;
          ctx.fillRect(-s / 2, -s / 2, s, s);
        } else {
          // Micro crosshair plus
          const s = sp.size * 0.5;
          ctx.beginPath();
          ctx.moveTo(-s, 0);
          ctx.lineTo(s, 0);
          ctx.moveTo(0, -s);
          ctx.lineTo(0, s);
          ctx.stroke();
        }
        ctx.restore();
      }

      ctx.restore();
    };

    const draw = (now: number) => {
      const timeSec = now * 0.001;
      const elapsedIntro = (now - mountedAt) * 0.001;
      ctx.clearRect(0, 0, width, height);

      let needsMoreFrames = hoveredIdx >= 0 || kicks.length > 0;

      // Apply pending click spring kicks
      if (kicks.length > 0) {
        const remaining: WaveKick[] = [];
        for (const k of kicks) {
          if (timeSec >= k.triggerAt) {
            const target = glyphs[k.index];
            if (target) {
              target.velY -= k.velocity;
            }
          } else {
            remaining.push(k);
          }
        }
        kicks = remaining;
      }

      for (let i = 0; i < glyphs.length; i += 1) {
        const g = glyphs[i];

        // Intro blueprint sweep (left -> right across characters)
        if (!reduced && g.introProgress < 1) {
          const delay = i * 0.042;
          const p = Math.max(0, Math.min(1, (elapsedIntro - delay) / 0.58));
          g.introProgress = 1 - (1 - p) ** 3;
          if (g.introProgress < 1) needsMoreFrames = true;
        }

        // Smooth hover blend
        const targetHover = i === hoveredIdx ? 1 : 0;
        g.hover += (targetHover - g.hover) * 0.2;
        if (Math.abs(targetHover - g.hover) > 0.005) {
          needsMoreFrames = true;
        } else {
          g.hover = targetHover;
        }

        // Spring physics for click wave
        const springF = -g.offsetY * 0.22;
        g.velY = (g.velY + springF) * 0.78;
        g.offsetY += g.velY;
        if (Math.abs(g.offsetY) > 0.08 || Math.abs(g.velY) > 0.08) {
          needsMoreFrames = true;
        } else {
          g.offsetY = 0;
          g.velY = 0;
        }

        const introBlueprint =
          !reduced && g.introProgress < 1 ? Math.sin(g.introProgress * Math.PI) * 0.85 : 0;
        const blueprintAmount = Math.max(g.hover, introBlueprint);
        const solidAlpha = reduced
          ? 1
          : Math.max(0, g.introProgress * (1 - g.hover * 0.96));

        const drawY = g.y + g.offsetY + (1 - g.introProgress) * 14;

        ctx.save();
        ctx.font = `700 ${fontSize}px Poppins, system-ui, sans-serif`;
        ctx.textBaseline = "alphabetic";

        // 1. Solid filled typography
        if (solidAlpha > 0.01) {
          ctx.globalAlpha = solidAlpha;
          ctx.fillStyle = g.isDot
            ? palette.accent
            : g.line === 0
              ? palette.primary
              : palette.secondary;
          ctx.fillText(g.char, g.x, drawY);
        }

        // 2. Technical dashed wireframe outline when hovered or sweeping in
        if (blueprintAmount > 0.02) {
          ctx.globalAlpha = blueprintAmount;
          ctx.lineWidth = g.isDot ? 2 : 1.75;
          ctx.strokeStyle = g.isDot ? palette.accent : palette.primary;
          ctx.setLineDash([4, 2]);
          ctx.lineDashOffset = -timeSec * 22;
          ctx.strokeText(g.char, g.x, drawY);

          // Inner secondary violet dashed echo
          ctx.globalAlpha = blueprintAmount * 0.45;
          ctx.strokeStyle = palette.accent;
          ctx.lineWidth = 1;
          ctx.strokeText(g.char, g.x + 1.5, drawY + 1.5);
          ctx.setLineDash([]);
        }
        ctx.restore();

        // 3. CAD bounding box + handles + orbiting geometric specks
        if (blueprintAmount > 0.05) {
          drawBlueprintOverlay(g, blueprintAmount, timeSec, drawY - g.y);
        }
      }

      if (needsMoreFrames && inView && !paused) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = 0;
      }
    };

    const wake = () => {
      if (paused && !reduced) {
        draw(performance.now());
        return;
      }
      if (!rafId && inView) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduced) return;
      const rect = canvas.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      const hit = hitTest(pointerX, pointerY);
      if (hit !== hoveredIdx) {
        hoveredIdx = hit;
        canvas.style.cursor = hit >= 0 ? "pointer" : "default";
      }
      wake();
    };

    const onPointerLeave = () => {
      hoveredIdx = -1;
      canvas.style.cursor = "default";
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reduced || paused) return;
      const rect = canvas.getBoundingClientRect();
      const idx = hitTest(e.clientX - rect.left, e.clientY - rect.top);
      if (idx < 0) return;

      const nowSec = performance.now() * 0.001;
      const baseVel = Math.max(8, fontSize * 0.14);
      kicks.push({ index: idx, triggerAt: nowSec, velocity: baseVel });

      for (let dist = 1; dist < glyphs.length; dist += 1) {
        const v = baseVel * Math.pow(0.64, dist);
        if (v < 1.2) break;
        const delay = dist * 0.052;
        if (idx - dist >= 0) {
          kicks.push({ index: idx - dist, triggerAt: nowSec + delay, velocity: v });
        }
        if (idx + dist < glyphs.length) {
          kicks.push({ index: idx + dist, triggerAt: nowSec + delay, velocity: v });
        }
      }
      wake();
    };

    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
      draw(performance.now());
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) wake();
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      measureAndLayout();
      draw(performance.now());
      wake();
    });
    ro.observe(wrap);

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("pointerdown", onPointerDown, { passive: true });

    void document.fonts.ready.then(() => {
      mountedAt = performance.now();
      measureAndLayout();
      wake();
    });

    measureAndLayout();
    wake();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointerdown", onPointerDown);
    };
  }, [firstName, lastName, prefersReduced, paused]);

  return (
    <div ref={wrapRef} className="blueprint-name">
      <h1 className="visually-hidden">{fullName}</h1>
      <canvas
        ref={canvasRef}
        className="blueprint-name__canvas"
        aria-hidden="true"
      />
    </div>
  );
}

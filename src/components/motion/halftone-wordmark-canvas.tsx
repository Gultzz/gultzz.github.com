"use client";

import { useEffect, useRef } from "react";
import { useAmbientMotion } from "./motion-context";

interface Dot {
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  strength: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  strength: number;
}

interface HalftoneWordmarkCanvasProps {
  word: string;
}

/**
 * Interactive halftone dot-matrix wordmark inspired by pedrolcs.com's signature footer.
 * Supports smooth mouse repulsion + chromatic brand energy + click shockwave ripples.
 */
export function HalftoneWordmarkCanvas({ word }: HalftoneWordmarkCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { paused } = useAmbientMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    let width = 0;
    let height = 0;
    let dots: Dot[] = [];
    let waves: Shockwave[] = [];
    let frameId = 0;
    let inView = false;
    let pageVisible = !document.hidden;

    const pointer = { x: -9999, y: -9999, active: false };

    const getColors = () => {
      const cs = getComputedStyle(document.documentElement);
      return {
        dot: cs.getPropertyValue("--text").trim() || "#f4f4f7",
        accent: cs.getPropertyValue("--accent").trim() || "#a07cff",
      };
    };

    let colors = getColors();

    const sampleWord = () => {
      if (width < 10 || height < 10) return;
      const offscreen = document.createElement("canvas");
      offscreen.width = Math.round(width);
      offscreen.height = Math.round(height);
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const refSize = 100;
      offCtx.font = `800 ${refSize}px Poppins, system-ui, sans-serif`;
      const measured =
        offCtx.measureText(word).width || refSize * word.length * 0.65;
      const fitWidthSize = ((width * 0.92) / measured) * refSize;
      const fontSize = Math.min(height * 0.92, fitWidthSize);
      offCtx.fillStyle = "#ffffff";
      offCtx.font = `800 ${Math.round(fontSize)}px Poppins, system-ui, sans-serif`;
      offCtx.textAlign = "center";
      offCtx.textBaseline = "middle";
      offCtx.fillText(word, width / 2, height * 0.54);

      const image = offCtx.getImageData(
        0,
        0,
        offscreen.width,
        offscreen.height,
      ).data;
      const gap = width < 640 ? 6 : 8;
      const nextDots: Dot[] = [];

      for (let y = Math.floor(gap / 2); y < offscreen.height; y += gap) {
        for (let x = Math.floor(gap / 2); x < offscreen.width; x += gap) {
          const alpha = image[(y * offscreen.width + x) * 4 + 3];
          if (alpha > 110) {
            nextDots.push({
              baseX: x,
              baseY: y,
              x,
              y,
              vx: 0,
              vy: 0,
              strength: alpha / 255,
            });
          }
        }
      }
      dots = nextDots;
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      const baseRadius = width < 640 ? 2.1 : 2.8;
      ctx.fillStyle = colors.dot;
      ctx.globalAlpha = 0.86;
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        ctx.beginPath();
        ctx.arc(
          d.baseX,
          d.baseY,
          baseRadius * (0.7 + d.strength * 0.35),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const render = () => {
      if (paused || !inView || !pageVisible) return;
      ctx.clearRect(0, 0, width, height);
      const baseRadius = width < 640 ? 2.1 : 2.8;
      const radius = isCoarse ? 0 : 135;
      const radiusSq = radius * radius;
      let stillMoving = pointer.active || waves.length > 0;

      // Advance expanding shockwave rings
      if (waves.length > 0) {
        const activeWaves: Shockwave[] = [];
        for (const w of waves) {
          w.radius += 11;
          w.strength *= 0.94;
          if (w.radius < w.maxRadius && w.strength > 0.04) {
            activeWaves.push(w);
          }
        }
        waves = activeWaves;
      }

      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        let targetX = d.baseX;
        let targetY = d.baseY;
        let energy = 0;

        if (pointer.active && radius > 0) {
          const dx = d.baseX - pointer.x;
          const dy = d.baseY - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < radiusSq && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / radius) ** 2;
            const push = force * 28;
            targetX += (dx / dist) * push;
            targetY += (dy / dist) * push;
            energy = Math.max(energy, force);
          }
        }

        for (let wIdx = 0; wIdx < waves.length; wIdx += 1) {
          const w = waves[wIdx];
          const dx = d.baseX - w.x;
          const dy = d.baseY - w.y;
          const dist = Math.hypot(dx, dy) || 1;
          const ringDist = Math.abs(dist - w.radius);
          if (ringDist < 38) {
            const f = (1 - ringDist / 38) * w.strength;
            targetX += (dx / dist) * f * 26;
            targetY += (dy / dist) * f * 26;
            energy = Math.max(energy, f);
          }
        }

        d.vx = (d.vx + (targetX - d.x) * 0.15) * 0.78;
        d.vy = (d.vy + (targetY - d.y) * 0.15) * 0.78;
        d.x += d.vx;
        d.y += d.vy;

        if (Math.abs(d.vx) > 0.04 || Math.abs(d.vy) > 0.04) {
          stillMoving = true;
        }

        ctx.beginPath();
        ctx.fillStyle = energy > 0.12 ? colors.accent : colors.dot;
        ctx.globalAlpha = energy > 0.12 ? 0.98 : 0.84;
        ctx.arc(
          d.x,
          d.y,
          baseRadius * (0.72 + d.strength * 0.3 + energy * 0.48),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (stillMoving) {
        frameId = requestAnimationFrame(render);
      } else {
        frameId = 0;
      }
    };

    const wake = () => {
      if (paused) {
        drawStatic();
        return;
      }
      if (!frameId && inView && pageVisible) {
        frameId = requestAnimationFrame(render);
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sampleWord();
      drawStatic();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (paused) return;
      const rect = canvas.getBoundingClientRect();
      waves.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 6,
        maxRadius: Math.max(width, height) * 0.9,
        strength: 1.25,
      });
      wake();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      wake();
    };

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (!pageVisible) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const themeObserver = new MutationObserver(() => {
      colors = getColors();
      drawStatic();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) drawStatic();
      },
      { threshold: 0.05 },
    );
    io.observe(canvas);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerdown", onPointerDown, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    void document.fonts.ready.then(resize);

    return () => {
      cancelAnimationFrame(frameId);
      io.disconnect();
      ro.disconnect();
      themeObserver.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [word, paused]);

  return (
    <div className="hwf-wordmark-stage" aria-hidden="true">
      <canvas ref={canvasRef} className="hwf-wordmark-canvas" />
    </div>
  );
}

"use client";

import { ArrowUpRight, FileText } from "lucide-react";
import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { useAmbientMotion } from "./motion-context";

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  accent: boolean;
}

interface PrismaticCtaButtonProps {
  href: string;
  label: string;
  hoverLabel: string;
  ariaLabel: string;
  external?: boolean;
  className?: string;
}

/**
 * Advanced magnetic + rotating conic-beam + cursor-spotlight + 3D perspective
 * rolling split-text + micro-spark canvas CTA button designed for the Resume actions.
 */
export function PrismaticCtaButton({
  href,
  label,
  hoverLabel,
  ariaLabel,
  external = true,
  className = "",
}: PrismaticCtaButtonProps) {
  const prefersReduced = useReducedMotion();
  const { paused } = useAmbientMotion();
  const btnRef = useRef<HTMLAnchorElement>(null);
  const sparkCanvasRef = useRef<HTMLCanvasElement>(null);
  const sparksRef = useRef<Spark[]>([]);
  const rafRef = useRef(0);

  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 260, damping: 18, mass: 0.4 });
  const springY = useSpring(magY, { stiffness: 260, damping: 18, mass: 0.4 });

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const spawnSparks = (originX: number, originY: number, count: number) => {
    if (prefersReduced || paused) return;
    const canvas = sparkCanvasRef.current;
    const btn = btnRef.current;
    if (!canvas || !btn) return;

    const rect = btn.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    if (canvas.width !== Math.round(rect.width * dpr)) {
      canvas.width = Math.max(1, Math.round(rect.width * dpr));
      canvas.height = Math.max(1, Math.round(rect.height * dpr));
    }

    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.6;
      const speed = 1.2 + Math.random() * 2.6;
      sparksRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 2.2 + Math.random() * 2.2,
        life: 0,
        maxLife: 24 + Math.random() * 18,
        accent: i % 2 === 0,
      });
    }

    if (rafRef.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const step = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);
      const alive: Spark[] = [];

      for (const sp of sparksRef.current) {
        sp.life += 1;
        if (sp.life >= sp.maxLife) continue;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.93;
        sp.vy *= 0.93;

        const alpha = 1 - sp.life / sp.maxLife;
        ctx.save();
        ctx.translate(sp.x, sp.y);
        ctx.rotate(Math.PI / 4 + sp.life * 0.08);
        ctx.globalAlpha = alpha * 0.9;
        ctx.fillStyle = sp.accent ? "#ffffff" : "#d8c4ff";
        const s = sp.size * (0.4 + alpha * 0.7);
        ctx.fillRect(-s / 2, -s / 2, s, s);
        ctx.restore();
        alive.push(sp);
      }

      sparksRef.current = alive;
      if (alive.length > 0) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
        rafRef.current = 0;
      }
    };

    rafRef.current = requestAnimationFrame(step);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (prefersReduced || paused || e.pointerType !== "mouse") return;
    const el = btnRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const rx = e.clientX - rect.left;
    const ry = e.clientY - rect.top;
    el.style.setProperty("--cta-x", `${rx}px`);
    el.style.setProperty("--cta-y", `${ry}px`);

    const nx = (rx / rect.width - 0.5) * 2;
    const ny = (ry / rect.height - 0.5) * 2;
    magX.set(nx * 6);
    magY.set(ny * 4);
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    spawnSparks(e.clientX - rect.left, e.clientY - rect.top, 10);
  };

  const handlePointerLeave = () => {
    magX.set(0);
    magY.set(0);
  };

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    spawnSparks(
      e.clientX ? e.clientX - rect.left : rect.width * 0.5,
      e.clientY ? e.clientY - rect.top : rect.height * 0.5,
      16,
    );
  };

  const externalProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <m.a
      ref={btnRef}
      href={href}
      aria-label={ariaLabel}
      className={`prismatic-cta ${className}`.trim()}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      {...externalProps}
    >
      <span className="prismatic-cta__beam" aria-hidden="true" />
      <span className="prismatic-cta__surface" aria-hidden="true" />
      <span className="prismatic-cta__spotlight" aria-hidden="true" />
      <span className="prismatic-cta__shimmer" aria-hidden="true" />
      <canvas
        ref={sparkCanvasRef}
        className="prismatic-cta__sparks"
        aria-hidden="true"
      />

      <span className="prismatic-cta__viewport" aria-hidden="true">
        <span className="prismatic-cta__face prismatic-cta__face--idle">
          <span className="prismatic-cta__pulse" />
          <FileText size={16} strokeWidth={2.2} />
          <span>{label}</span>
        </span>

        <span className="prismatic-cta__face prismatic-cta__face--hover">
          <span>{hoverLabel}</span>
          <ArrowUpRight size={17} strokeWidth={2.4} className="prismatic-cta__arrow" />
        </span>
      </span>
    </m.a>
  );
}

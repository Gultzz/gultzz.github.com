"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useAmbientMotion } from "./motion-context";

const VERT_SRC = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uTexture;
uniform vec2 uResolution;
uniform vec2 uTexSize;
uniform vec2 uMouse;
uniform float uSquareSize;
uniform float uLensDistortion;
uniform float uRgbShift;
uniform float uTime;
uniform float uPaused;
uniform float uAlignMode; // 0 = center, 1 = top, 2 = bottom
uniform vec3 uRimColor;

vec2 getCoverUv(vec2 uv, vec2 meshSize, vec2 texSize, float alignMode) {
  float meshAspect = meshSize.x / max(meshSize.y, 1.0);
  float texAspect = texSize.x / max(texSize.y, 1.0);
  vec2 scale = vec2(1.0);
  if (meshAspect > texAspect) {
    scale.y = texAspect / meshAspect;
  } else {
    scale.x = meshAspect / texAspect;
  }
  float y = (uv.y - 0.5) * scale.y + 0.5;
  if (alignMode > 0.5 && alignMode < 1.5) {
    y = 1.0 - (1.0 - uv.y) * scale.y;
  } else if (alignMode >= 1.5) {
    y = uv.y * scale.y;
  }
  return vec2((uv.x - 0.5) * scale.x + 0.5, y);
}

// Exact Codrops PointerSquareLensDistortion optical CC lens equation
float getCCLensScale(float distortion, float radius2) {
  if (distortion >= 0.0) {
    return 1.0 + distortion * radius2;
  }
  return 1.0 / (1.0 - distortion * radius2);
}

vec2 getCCLensUv(vec2 uv, vec2 resolution, float distortion) {
  vec2 centeredUv = uv - 0.5;
  vec2 aspectScale = vec2(resolution.x / resolution.y, 1.0);
  vec2 centeredPosition = centeredUv * aspectScale;
  float radius2 = dot(centeredPosition, centeredPosition);
  float lensScale = getCCLensScale(distortion, radius2);
  vec2 distortedPosition = centeredPosition * lensScale;
  vec2 distortedCenteredUv = distortedPosition / aspectScale;
  vec2 distortedUv = distortedCenteredUv + 0.5;
  return uv - (distortedUv - uv);
}

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.53);
  return fract(p.x * p.y);
}

vec3 sampleColor(vec2 uv) {
  vec2 clampedUv = clamp(uv, vec2(0.002), vec2(0.998));
  vec3 rgb = texture(uTexture, clampedUv).rgb;
  // Crisp natural saturation & contrast pop inside the color optical lens
  float luma = dot(rgb, vec3(0.299, 0.587, 0.114));
  vec3 sat = mix(vec3(luma), rgb, 1.12);
  return clamp((sat - 0.5) * 1.05 + 0.5, 0.0, 1.0);
}

void main() {
  vec2 coverUv = getCoverUv(vUv, uResolution, uTexSize, uAlignMode);

  // Square lens space centered at eased pointer uMouse in [-1, 1]
  vec2 uvSquare = vUv * 2.0 - 1.0;
  uvSquare -= uMouse;
  vec2 squareAspectScale = vec2(
    min(uResolution.y / max(uResolution.x, 1.0), 1.0),
    min(uResolution.x / max(uResolution.y, 1.0), 1.0)
  );
  uvSquare /= squareAspectScale;

  float halfSize = max(uSquareSize, 0.0);
  float squareMask = 0.0;
  float borderMask = 0.0;
  if (halfSize > 0.004) {
    squareMask =
      step(-halfSize, uvSquare.x) * (1.0 - step(halfSize, uvSquare.x)) *
      step(-halfSize, uvSquare.y) * (1.0 - step(halfSize, uvSquare.y));

    float pxUv = 2.6 / max(min(uResolution.x, uResolution.y), 1.0);
    float innerMask =
      step(-(halfSize - pxUv), uvSquare.x) * (1.0 - step(halfSize - pxUv, uvSquare.x)) *
      step(-(halfSize - pxUv), uvSquare.y) * (1.0 - step(halfSize - pxUv, uvSquare.y));
    borderMask = max(0.0, squareMask - innerMask);
  }

  // 1. OUTSIDE SQUARE LENS: Editorial High-Contrast Black & White with Codrops wave + grain
  float distToLens = length(uvSquare) - halfSize;
  float wake = halfSize > 0.01 ? exp(-max(distToLens, 0.0) * 7.5) * (1.0 - squareMask) : 0.0;
  float wave = sin(coverUv.y * 12.0 + uTime * 1.15) * (0.0018 + wake * 0.0065) * (1.0 - uPaused);
  float jitter = (hash21(floor(vUv * uResolution * 0.55) + floor(uTime * 10.0) * (1.0 - uPaused)) - 0.5) * 0.0038 * (1.0 - uPaused);
  vec3 rawOutside = texture(uTexture, clamp(coverUv + vec2(jitter, wave), vec2(0.002), vec2(0.998))).rgb;
  float mono = dot(rawOutside, vec3(0.299, 0.587, 0.114));
  float contrastMono = clamp((mono - 0.5) * 1.14 + 0.49, 0.0, 1.0);
  float filmGrain = (hash21(vUv * uResolution + fract(uTime) * (1.0 - uPaused)) - 0.5) * 0.04;
  vec3 outsideColor = vec3(clamp(contrastMono + filmGrain, 0.0, 1.0));

  // 2. INSIDE SQUARE LENS: Vivid Full-Color + Optical CC Lens Distortion + Edge RGB Shift
  vec3 insideColor = outsideColor;
  if (squareMask > 0.5 && halfSize > 0.004) {
    vec2 squareUv = uvSquare / (halfSize * 2.0) + 0.5;
    vec2 distortedSquareUv = getCCLensUv(squareUv, vec2(1.0), uLensDistortion);
    vec2 squareLensOffset = distortedSquareUv - squareUv;
    vec2 viewportLensOffset = squareLensOffset * halfSize * squareAspectScale;
    vec2 lensUv = getCoverUv(vUv + viewportLensOffset, uResolution, uTexSize, uAlignMode);

    vec2 rgbDir = (squareUv - 0.5) * 2.0;
    float edgeFactor = smoothstep(0.16, 0.98, length(rgbDir));
    vec2 shift = rgbDir * uRgbShift * edgeFactor;
    float r = sampleColor(lensUv + shift).r;
    float g = sampleColor(lensUv).g;
    float b = sampleColor(lensUv - shift).b;

    float glassSpec = pow(max(0.0, 1.0 - length(squareUv - vec2(0.18, 0.84)) * 1.45), 3.0) * 0.13;
    insideColor = vec3(r, g, b) + vec3(glassSpec);
    insideColor = mix(insideColor, uRimColor, borderMask * 0.9);
  }

  fragColor = vec4(mix(outsideColor, insideColor, squareMask), 1.0);
}
`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string,
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

interface WebGLAsciiLensProps {
  srcAvif: string;
  srcWebp: string;
  srcFallback?: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  align?: "center" | "top" | "bottom";
  lensSize?: number;
  priority?: boolean;
}

/**
 * High-performance pure WebGL2 GLSL Codrops Pointer Square Lens Distortion stage:
 * - Resting state: crisp editorial Black & White photo with subtle wave + grain.
 * - Hover / touch drag: opens an eased square optical distortion lens with radial
 *   RGB chromatic shift revealing vivid full color inside the glass window.
 */
export function WebGLAsciiLens({
  srcAvif,
  srcWebp,
  srcFallback,
  alt,
  width,
  height,
  className = "",
  imgClassName = "",
  align = "center",
  lensSize = 0.48,
  priority = false,
}: WebGLAsciiLensProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();
  const { paused } = useAmbientMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const imageTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, imageTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const loc = {
      texture: gl.getUniformLocation(program, "uTexture"),
      resolution: gl.getUniformLocation(program, "uResolution"),
      texSize: gl.getUniformLocation(program, "uTexSize"),
      mouse: gl.getUniformLocation(program, "uMouse"),
      squareSize: gl.getUniformLocation(program, "uSquareSize"),
      lensDistortion: gl.getUniformLocation(program, "uLensDistortion"),
      rgbShift: gl.getUniformLocation(program, "uRgbShift"),
      time: gl.getUniformLocation(program, "uTime"),
      paused: gl.getUniformLocation(program, "uPaused"),
      alignMode: gl.getUniformLocation(program, "uAlignMode"),
      rimColor: gl.getUniformLocation(program, "uRimColor"),
    };

    const reduced = Boolean(prefersReduced);
    const alignCode = align === "top" ? 1 : align === "bottom" ? 2 : 0;
    let texLoaded = false;
    let texRequested = false;
    let texW = width;
    let texH = height;
    let cssWidth = 340;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    let inView = priority;
    let pageVisible = !document.hidden;
    let contextLost = false;
    let rafId = 0;
    let lastIdleFrame = 0;

    const state = {
      mouseX: 0,
      mouseY: 0,
      targetX: 0,
      targetY: 0,
      squareSize: 0,
      targetSquareSize: 0,
      velocity: 0,
      hovering: false,
    };

    const drawFrame = (timeSec: number) => {
      if (!texLoaded || contextLost) return;

      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.viewport(0, 0, canvas.width, canvas.height);

      const lensSizeNorm = state.squareSize;
      const dynamicDistortion = 0.52 + Math.min(state.velocity * 0.45, 0.24);
      const dynamicRgbShift =
        0.009 *
        Math.min(lensSizeNorm / 0.36, 1.0) *
        (1.0 + Math.min(state.velocity * 0.55, 0.45));

      gl.uniform1i(loc.texture, 0);
      gl.uniform2f(loc.resolution, canvas.width, canvas.height);
      gl.uniform2f(loc.texSize, texW, texH);
      gl.uniform2f(loc.mouse, state.mouseX, state.mouseY);
      gl.uniform1f(loc.squareSize, lensSizeNorm);
      gl.uniform1f(loc.lensDistortion, dynamicDistortion);
      gl.uniform1f(loc.rgbShift, dynamicRgbShift);
      gl.uniform1f(loc.time, timeSec);
      gl.uniform1f(loc.paused, paused || reduced ? 1 : 0);
      gl.uniform1f(loc.alignMode, alignCode);
      // Vivid electric purple optical reticle rim (#9d5cff)
      gl.uniform3f(loc.rimColor, 0.62, 0.36, 1.0);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const tick = (now: number) => {
      if (contextLost || !inView || !pageVisible) {
        rafId = 0;
        return;
      }

      const activeInteraction =
        state.hovering ||
        state.squareSize > 0.004 ||
        Math.abs(state.targetSquareSize - state.squareSize) > 0.002;

      if (!activeInteraction) {
        if (paused || reduced) {
          drawFrame(now * 0.001);
          rafId = 0;
          return;
        }
        if (now - lastIdleFrame < 56) {
          rafId = requestAnimationFrame(tick);
          return;
        }
        lastIdleFrame = now;
      }

      const easePointer = reduced ? 1 : 0.14;
      const easeSize = reduced ? 1 : 0.16;

      const dx = state.targetX - state.mouseX;
      const dy = state.targetY - state.mouseY;
      state.mouseX += dx * easePointer;
      state.mouseY += dy * easePointer;
      state.squareSize += (state.targetSquareSize - state.squareSize) * easeSize;
      if (!state.hovering && state.squareSize < 0.003) {
        state.squareSize = 0;
      }

      const speed = Math.hypot(dx, dy);
      state.velocity = state.velocity * 0.84 + speed * 0.35;

      drawFrame(now * 0.001);
      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (contextLost || !texLoaded || !inView || !pageVisible) return;
      if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      cssWidth = Math.max(rect.width, 1);
      const cssHeight = Math.max(rect.height, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.round(cssWidth * dpr));
      canvas.height = Math.max(1, Math.round(cssHeight * dpr));
      drawFrame(performance.now() * 0.001);
    };

    const loadTexture = () => {
      if (texRequested || contextLost) return;
      texRequested = true;
      const img = new Image();
      img.decoding = "async";
      img.src = srcWebp;
      img.onload = () => {
        if (contextLost) return;
        texW = img.naturalWidth || width;
        texH = img.naturalHeight || height;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, imageTex);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, 1);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        texLoaded = true;
        resize();
        setReady(true);
        wake();
      };
      if (srcFallback) {
        img.onerror = () => {
          img.onerror = null;
          img.src = srcFallback;
        };
      }
    };

    const updatePointerFromClient = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      const nx = ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = -(((clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1);
      state.targetX = Math.max(-1, Math.min(1, nx));
      state.targetY = Math.max(-1, Math.min(1, ny));
      if (!state.hovering && state.squareSize < 0.01) {
        state.mouseX = state.targetX;
        state.mouseY = state.targetY;
      }
      state.hovering = true;
      state.targetSquareSize = cssWidth < 130 ? 0.62 : lensSize;
      loadTexture();
      wake();
    };

    const onPointerEnter = (e: PointerEvent) => {
      updatePointerFromClient(e.clientX, e.clientY);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse" || e.buttons > 0) {
        updatePointerFromClient(e.clientX, e.clientY);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      updatePointerFromClient(e.clientX, e.clientY);
    };

    const onPointerLeave = () => {
      state.hovering = false;
      state.targetSquareSize = 0;
      wake();
    };

    const onVisibility = () => {
      pageVisible = !document.hidden;
      if (pageVisible) {
        wake();
      } else {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          loadTexture();
          wake();
        } else {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: priority ? "0px" : "240px", threshold: 0.01 },
    );
    io.observe(container);

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    container.addEventListener("pointerenter", onPointerEnter, { passive: true });
    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerdown", onPointerDown, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    container.addEventListener("pointercancel", onPointerLeave);
    canvas.addEventListener("webglcontextlost", onContextLost);
    document.addEventListener("visibilitychange", onVisibility);

    if (priority) {
      loadTexture();
    }

    resize();

    return () => {
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      container.removeEventListener("pointerenter", onPointerEnter);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointerleave", onPointerLeave);
      container.removeEventListener("pointercancel", onPointerLeave);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteTexture(imageTex);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, [srcWebp, srcFallback, width, height, align, lensSize, priority, prefersReduced, paused]);

  return (
    <div
      ref={containerRef}
      className={`ascii-lens ${className}`.trim()}
      data-webgl-ready={ready ? "true" : "false"}
    >
      <picture>
        <source srcSet={srcAvif} type="image/avif" />
        <source srcSet={srcWebp} type="image/webp" />
        <img
          src={srcFallback ?? srcWebp}
          alt={alt}
          width={width}
          height={height}
          fetchPriority={priority ? "high" : undefined}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={`ascii-lens__img ${imgClassName}`.trim()}
        />
      </picture>

      <canvas
        ref={canvasRef}
        className="ascii-lens__canvas"
        aria-hidden="true"
      />
    </div>
  );
}

"use client";

import { useEffect, useRef } from "react";
import { useAmbientMotion } from "./motion-context";

const GLYPHS = " .,:;-=+*#%@GS";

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

uniform sampler2D uAtlas;
uniform vec2 uResolution;
uniform float uTime;
uniform float uScroll;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uVelocity;
uniform vec3 uBaseColor;
uniform vec3 uAccentColor;
uniform vec3 uIndigoColor;
uniform float uIsLight;
uniform float uGlyphCount;
uniform float uCellSize;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.52;
  mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
  for (int i = 0; i < 3; i++) {
    v += a * noise(p);
    p = rot * p * 1.92 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 fragPx = vec2(vUv.x * uResolution.x, (1.0 - vUv.y) * uResolution.y);
  vec2 cell = floor(fragPx / uCellSize);
  vec2 cellLocal = fract(fragPx / uCellSize);
  vec2 cellCenter = (cell + 0.5) * uCellSize;

  vec2 uvField = (cellCenter + vec2(0.0, uScroll * 0.22)) / max(uResolution.x, 720.0);
  float t = uTime * 0.26;

  float n1 = fbm(uvField * 3.1 + vec2(t * 0.45, -t * 0.32));
  float n2 = fbm(uvField * 5.4 - vec2(t * 0.35, t * 0.42) + n1 * 0.85);
  float field = clamp(n1 * 0.55 + n2 * 0.55 - 0.14, 0.0, 1.0);

  // Subtle diagonal architectural ridge wave
  float ridge = sin(uvField.x * 9.0 + uvField.y * 5.0 - uTime * 0.65) * 0.5 + 0.5;
  field = mix(field, field * 0.8 + ridge * 0.28, 0.35);

  // Interactive cursor gravity ripple + velocity energy boost
  float pointerBoost = 0.0;
  float ringPulse = 0.0;
  if (uPointerActive > 0.01) {
    float dist = length(cellCenter - uPointer);
    float radius = 230.0 + clamp(uVelocity * 12.0, 0.0, 90.0);
    if (dist < radius) {
      float falloff = 1.0 - dist / radius;
      pointerBoost = falloff * falloff * uPointerActive * (0.68 + clamp(uVelocity * 0.08, 0.0, 0.45));
      ringPulse = sin(dist * 0.055 - uTime * 5.2) * 0.5 + 0.5;
      pointerBoost += ringPulse * falloff * falloff * 0.18 * uPointerActive;
    }
  }

  float energy = clamp(field + pointerBoost, 0.0, 1.0);
  float glyphIdx = floor(energy * (uGlyphCount - 1.0) + 0.5);
  if (glyphIdx < 0.5) {
    fragColor = vec4(0.0);
    return;
  }

  vec2 atlasUv = vec2((glyphIdx + cellLocal.x) / uGlyphCount, cellLocal.y);
  float mask = texture(uAtlas, atlasUv).r;
  if (mask < 0.06) {
    fragColor = vec4(0.0);
    return;
  }

  float baseAlpha = uIsLight > 0.5
    ? mix(0.06, 0.20, energy)
    : mix(0.06, 0.24, energy);
  float alpha = min(baseAlpha + pointerBoost * (uIsLight > 0.5 ? 0.42 : 0.52), 0.78) * mask;

  vec3 crestColor = mix(uBaseColor, uIndigoColor, smoothstep(0.45, 0.82, field));
  vec3 finalColor = mix(crestColor, uAccentColor, clamp(pointerBoost * 1.45 + smoothstep(0.76, 0.98, energy) * 0.45, 0.0, 1.0));

  fragColor = vec4(finalColor * alpha, alpha);
}
`;

function parseCssColor(raw: string, fallback: [number, number, number]): [number, number, number] {
  const value = raw.trim();
  if (value.startsWith("#")) {
    const hex = value.slice(1);
    const full =
      hex.length === 3
        ? hex
            .split("")
            .map((c) => c + c)
            .join("")
        : hex;
    if (full.length === 6) {
      return [
        parseInt(full.slice(0, 2), 16) / 255,
        parseInt(full.slice(2, 4), 16) / 255,
        parseInt(full.slice(4, 6), 16) / 255,
      ];
    }
  }
  const rgbMatch = value.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/);
  if (rgbMatch) {
    return [
      Number(rgbMatch[1]) / 255,
      Number(rgbMatch[2]) / 255,
      Number(rgbMatch[3]) / 255,
    ];
  }
  return fallback;
}

function buildGlyphAtlas(cellPx: number): HTMLCanvasElement {
  const atlas = document.createElement("canvas");
  atlas.width = cellPx * GLYPHS.length;
  atlas.height = cellPx;
  const ctx = atlas.getContext("2d");
  if (!ctx) return atlas;

  ctx.clearRect(0, 0, atlas.width, atlas.height);
  ctx.fillStyle = "#ffffff";
  ctx.font = `600 ${Math.round(cellPx * 0.68)}px "JetBrains Mono", ui-monospace, monospace`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  for (let i = 0; i < GLYPHS.length; i += 1) {
    ctx.fillText(GLYPHS[i], i * cellPx + cellPx / 2, cellPx / 2 + 0.5);
  }
  return atlas;
}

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

/**
 * High-performance WebGL2 GLSL GPU glyph-field atmosphere inspired by pedrolcs.com.
 * Runs fluid FBM turbulence + scroll parallax + cursor gravity ripples directly on GPU,
 * with automatic Canvas2D fallback, tab visibility pause, and WCAG 2.2.2 motion pause.
 */
export function AsciiAtmosphereCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { paused } = useAmbientMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const cellSize = isCoarse ? 22 : 16;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
      powerPreference: "high-performance",
    });

    const getPalette = () => {
      const isLight =
        document.documentElement.getAttribute("data-theme") === "light";
      const cs = getComputedStyle(document.documentElement);
      return {
        isLight,
        base: parseCssColor(
          cs.getPropertyValue("--text-muted"),
          isLight ? [0.35, 0.37, 0.46] : [0.58, 0.6, 0.7],
        ),
        accent: parseCssColor(
          cs.getPropertyValue("--accent"),
          isLight ? [0.49, 0.23, 0.93] : [0.55, 0.24, 1.0],
        ),
        indigo: parseCssColor(
          cs.getPropertyValue("--brand-indigo"),
          [0.43, 0.16, 0.85],
        ),
      };
    };

    let palette = getPalette();
    let visible = !document.hidden;
    let rafId = 0;
    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      targetX: width * 0.5,
      targetY: height * 0.5,
      active: 0,
      targetActive: 0,
      velocity: 0,
    };

    // Fallback to clean static/lightweight 2D if WebGL2 unavailable
    if (!gl) {
      const ctx2d = canvas.getContext("2d");
      if (!ctx2d) return;

      const draw2d = (timeSec: number) => {
        ctx2d.clearRect(0, 0, width, height);
        ctx2d.font = `500 ${Math.round(cellSize * 0.66)}px ui-monospace, monospace`;
        ctx2d.textAlign = "center";
        ctx2d.textBaseline = "middle";
        const cols = Math.ceil(width / cellSize);
        const rows = Math.ceil(height / cellSize);
        const baseColor = palette.isLight ? "#5b5e76" : "#8f94ab";
        const accentColor = palette.isLight ? "#5a2bb0" : "#a07cff";

        for (let r = 0; r < rows; r += 1) {
          for (let c = 0; c < cols; c += 1) {
            const x = c * cellSize + cellSize * 0.5;
            const y = r * cellSize + cellSize * 0.5;
            const v =
              (Math.sin(c * 0.15 + timeSec * 0.5) *
                Math.cos((r + smoothScroll * 0.01) * 0.14 - timeSec * 0.35) +
                1) *
              0.5;
            const idx = Math.floor(v * (GLYPHS.length - 1));
            if (idx <= 0) continue;
            ctx2d.fillStyle = v > 0.72 ? accentColor : baseColor;
            ctx2d.globalAlpha = 0.08 + v * 0.14;
            ctx2d.fillText(GLYPHS[idx], x, y);
          }
        }
        ctx2d.globalAlpha = 1;
      };

      const resize2d = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
        draw2d(0.8);
      };

      resize2d();
      window.addEventListener("resize", resize2d, { passive: true });
      return () => {
        window.removeEventListener("resize", resize2d);
      };
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vert || !frag) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);
    gl.deleteShader(vert);
    gl.deleteShader(frag);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);

    const atlasCanvas = buildGlyphAtlas(32);
    const atlasTex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      atlasCanvas,
    );

    const loc = {
      atlas: gl.getUniformLocation(program, "uAtlas"),
      resolution: gl.getUniformLocation(program, "uResolution"),
      time: gl.getUniformLocation(program, "uTime"),
      scroll: gl.getUniformLocation(program, "uScroll"),
      pointer: gl.getUniformLocation(program, "uPointer"),
      pointerActive: gl.getUniformLocation(program, "uPointerActive"),
      velocity: gl.getUniformLocation(program, "uVelocity"),
      baseColor: gl.getUniformLocation(program, "uBaseColor"),
      accentColor: gl.getUniformLocation(program, "uAccentColor"),
      indigoColor: gl.getUniformLocation(program, "uIndigoColor"),
      isLight: gl.getUniformLocation(program, "uIsLight"),
      glyphCount: gl.getUniformLocation(program, "uGlyphCount"),
      cellSize: gl.getUniformLocation(program, "uCellSize"),
    };

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let contextLost = false;

    const renderFrame = (timeSec: number) => {
      if (contextLost) return;
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1i(loc.atlas, 0);
      gl.uniform2f(loc.resolution, canvas.width, canvas.height);
      gl.uniform1f(loc.time, timeSec);
      gl.uniform1f(loc.scroll, smoothScroll * dpr);
      gl.uniform2f(loc.pointer, pointer.x * dpr, pointer.y * dpr);
      gl.uniform1f(loc.pointerActive, pointer.active);
      gl.uniform1f(loc.velocity, pointer.velocity);
      gl.uniform3fv(loc.baseColor, palette.base);
      gl.uniform3fv(loc.accentColor, palette.accent);
      gl.uniform3fv(loc.indigoColor, palette.indigo);
      gl.uniform1f(loc.isLight, palette.isLight ? 1 : 0);
      gl.uniform1f(loc.glyphCount, GLYPHS.length);
      gl.uniform1f(loc.cellSize, cellSize * dpr);

      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      renderFrame(paused ? 1.2 : performance.now() * 0.001);
    };

    const tick = (now: number) => {
      if (paused || !visible || contextLost) return;
      rafId = requestAnimationFrame(tick);

      smoothScroll += (scrollY - smoothScroll) * 0.1;
      const dx = pointer.targetX - pointer.x;
      const dy = pointer.targetY - pointer.y;
      pointer.x += dx * 0.16;
      pointer.y += dy * 0.16;
      pointer.active += (pointer.targetActive - pointer.active) * 0.1;
      const speed = Math.hypot(dx, dy);
      pointer.velocity = pointer.velocity * 0.88 + speed * 0.12;

      renderFrame(now * 0.001);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.targetActive = 1;
    };

    const onPointerLeave = () => {
      pointer.targetActive = 0;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onVisibility = () => {
      visible = !document.hidden;
      if (visible && !paused) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(tick);
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      cancelAnimationFrame(rafId);
    };

    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
      if (paused) renderFrame(1.2);
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    canvas.addEventListener("webglcontextlost", onContextLost);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    if (!isCoarse) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    }
    document.addEventListener("visibilitychange", onVisibility);

    void document.fonts.ready.then(() => {
      if (contextLost) return;
      const updatedAtlas = buildGlyphAtlas(32);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, atlasTex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        updatedAtlas,
      );
      resize();
    });

    resize();
    if (!paused) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      canvas.removeEventListener("webglcontextlost", onContextLost);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      gl.deleteTexture(atlasTex);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
    };
  }, [paused]);

  return (
    <canvas
      ref={canvasRef}
      className="ascii-atmosphere"
      aria-hidden="true"
    />
  );
}

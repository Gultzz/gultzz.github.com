---
name: artifact-design
description: Use this skill when designing, building, or refining interactive UI artifacts, dashboards, components, or visual layouts. Enforces visual hierarchy, design token systems, responsive behavior, and production-grade aesthetics.
---

# Artifact Design — Interactive & Visual Systems

Use this skill to create high-fidelity, functional, and visually striking interactive artifacts (HTML/React/Tailwind/CSS widgets and web apps) rather than simple static mockups.

## 1. Visual Hierarchy & Design System

Every artifact must establish a cohesive design system before implementing components:

- **Color Palette & Contrast:**
  - 1 Primary brand color (with 50-900 shades or HSL variables).
  - Neutral grays with subtle tinting (e.g., slate, zinc) rather than pure `#000000` / `#ffffff`.
  - Semantic status colors: Success (emerald/green), Warning (amber), Danger (rose/red), Info (sky/blue).
  - Maintain WCAG AA contrast ratio (4.5:1 for normal text, 3:1 for large text).
- **Typography Scale:**
  - Distinct typographic scale: `xs` (12px), `sm` (14px), `base` (16px), `lg` (18px), `xl` (20px), `2xl` (24px), `3xl` (30px).
  - Explicit line-height (`leading-relaxed` for prose, `leading-tight` for headings).
  - Font weights used intentionally to communicate importance (medium/semibold for titles, regular for body).
- **Spacing & Layout:**
  - Strict 4px/8px grid system (`gap-2`, `gap-4`, `p-6`, etc.).
  - Generous whitespace to avoid cramped, cluttered interfaces.

---

## 2. Artifact Contract & Architecture

- **Self-Contained Executable State:**
  - Include all necessary styles, dependencies, and icons (e.g., Lucide, Tailwind CDN, or SVG icons).
  - State management should be intuitive (reactive filters, instant feedback, interactive tables).
- **Comprehensive States:**
  - Always design for all life-cycle states:
    1. **Empty State:** Friendly graphic or icon, helpful guidance, clear CTA.
    2. **Loading / Pending State:** Skeleton loaders or subtle spinners instead of jarring blank areas.
    3. **Active / Populated State:** Clean cards, tabular views, metrics cards with sparklines or indicators.
    4. **Error / Edge State:** Informative error banner with retry option.

---

## 3. Micro-Interactions & Animation Polish

- Use subtle transitions (`transition-all duration-200 ease-in-out` or Framer Motion / Motion primitives).
- Interactive elements must provide immediate visual feedback on `:hover`, `:focus-visible`, and `:active`.
- Smooth state transitions (filtering lists, expanding accordions, modal backdrops).

---

## 4. Verification Checklist

Before presenting the artifact:
1. Is it fully responsive on mobile (375px), tablet (768px), and desktop (1280px)?
2. Are interactive controls operable via keyboard (`Tab`, `Enter`, `Space`, `Escape`)?
3. Does the data presentation provide sorting, filtering, or search if dataset size > 5 items?
4. Is dark mode supported gracefully or does it feature a modern, cohesive theme?

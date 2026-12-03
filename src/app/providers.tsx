"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { AmbientMotionProvider } from "../components/motion/motion-context";

const loadMotionFeatures = () =>
  import("motion/react").then((mod) => mod.domMax);

export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <AmbientMotionProvider>{children}</AmbientMotionProvider>
      </MotionConfig>
    </LazyMotion>
  );
}

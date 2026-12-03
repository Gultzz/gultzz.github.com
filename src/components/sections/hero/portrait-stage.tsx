import type { CSSProperties } from "react";
import { BracketFrame } from "../../motion/bracket-frame";
import { WebGLAsciiLens } from "../../motion/webgl-ascii-lens";

interface PortraitStageProps {
  alt: string;
  position: string;
  monogram: string;
}

export function PortraitStage({ alt, position, monogram }: PortraitStageProps) {
  return (
    <figure
      className="portrait-stage hero-stagger"
      style={{ "--stagger": 2 } as CSSProperties}
    >
      <BracketFrame className="portrait-stage__frame">
        <WebGLAsciiLens
          srcAvif="/gustavo-schultz.avif"
          srcWebp="/gustavo-schultz.webp"
          srcFallback="/gustavo-schultz.jpg"
          alt={alt}
          width={400}
          height={400}
          align="center"
          lensSize={0.5}
          priority
          className="portrait-stage__viewport"
          imgClassName="portrait-stage__img"
        />
        <figcaption className="portrait-stage__caption">
          <span>{position}</span>
          <span className="portrait-stage__code">{monogram} · WebGL2</span>
        </figcaption>
      </BracketFrame>
    </figure>
  );
}

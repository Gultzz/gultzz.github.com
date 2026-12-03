"use client";

import { ArrowUpRight, Download, Globe, Smartphone } from "lucide-react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import type { ProjectItem, ProjectLink } from "../../../data/types";
import { BracketFrame } from "../../motion/bracket-frame";
import { WebGLAsciiLens } from "../../motion/webgl-ascii-lens";
import { Badge } from "../../ui/badge";

interface ProjectShowcaseCardProps {
  project: ProjectItem;
  index: number;
  featuredLabel: string;
  opensNewWindow: string;
}

function LinkIcon({ kind }: { kind: ProjectLink["kind"] }) {
  if (kind === "android") {
    return <Smartphone size={16} strokeWidth={2} aria-hidden="true" />;
  }
  if (kind === "releases") {
    return <Download size={16} strokeWidth={2} aria-hidden="true" />;
  }
  return <Globe size={16} strokeWidth={2} aria-hidden="true" />;
}

export function ProjectShowcaseCard({
  project,
  index,
  featuredLabel,
  opensNewWindow,
}: ProjectShowcaseCardProps) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 92%", "start 38%"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [34, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.97, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [0.15, 1]);

  return (
    <m.article
      ref={cardRef}
      className="project-showcase"
      style={prefersReduced ? undefined : { y, scale, opacity }}
      aria-labelledby={`project-${project.id}-title`}
    >
      <BracketFrame className="project-showcase__frame">
        <div className="project-showcase__grid">
          <div className="project-showcase__visual-col">
            <div className="project-preview-stage">
              <a
                href={project.links[0]?.href ?? "https://boodfy.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="project-preview-link"
                aria-label={`${project.name} — ${project.links[0]?.label ?? "Website"}, ${opensNewWindow}`}
              >
                <div className="project-preview__chrome" aria-hidden="true">
                  <span className="project-preview__dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="project-preview__url">boodfy.com</span>
                  <span className="project-preview__live">LIVE</span>
                </div>

                <WebGLAsciiLens
                  srcAvif={project.previewAvif}
                  srcWebp={project.previewWebp}
                  alt={project.previewAlt}
                  width={1200}
                  height={750}
                  align="top"
                  lensSize={0.58}
                  className="project-preview__media"
                  imgClassName="project-preview__img"
                />
              </a>
            </div>
          </div>

          <div className="project-showcase__content">
            <div className="project-showcase__eyebrow">
              <span className="project-showcase__num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <Badge tone="accent">{featuredLabel}</Badge>
              <span className="project-showcase__meta">{project.badge}</span>
            </div>

            <h3
              id={`project-${project.id}-title`}
              className="project-showcase__title"
            >
              {project.name}
            </h3>

            <p className="project-showcase__tagline">{project.tagline}</p>

            <p className="project-showcase__desc">{project.description}</p>

            <ul className="project-showcase__highlights" role="list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <div className="project-showcase__tags">
              {project.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>

            <div className="project-showcase__actions">
              {project.links.map((link, linkIdx) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    linkIdx === 0
                      ? "btn btn--accent project-cta"
                      : "btn project-cta"
                  }
                  aria-label={`${link.label}, ${opensNewWindow}`}
                >
                  <LinkIcon kind={link.kind} />
                  <span>{link.label}</span>
                  <ArrowUpRight
                    size={15}
                    strokeWidth={2.1}
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </BracketFrame>
    </m.article>
  );
}

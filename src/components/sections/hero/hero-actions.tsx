"use client";

import type { Portfolio } from "../../../data/portfolio";
import { PrismaticCtaButton } from "../../motion/prismatic-cta-button";
import { GitHubIcon, LinkedInIcon } from "../../ui/social-icons";

interface HeroActionsProps {
  data: Portfolio;
}

export function HeroActions({ data }: HeroActionsProps) {
  return (
    <div
      className="hero-actions hero-stagger"
      style={{ "--stagger": 3 } as React.CSSProperties}
    >
      <PrismaticCtaButton
        href={data.contact.resumeFile}
        label={data.actions.resume}
        hoverLabel={data.actions.resumeHover}
        ariaLabel={`${data.actions.resume}, ${data.accessibility.pdfDocument}, ${data.accessibility.opensNewWindow}`}
      />

      <span className="hero-actions__sep" aria-hidden="true" />

      <div className="hero-socials">
        <a
          href={data.contacts.github.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          aria-label={`GitHub (${data.contacts.github.label}), ${data.accessibility.opensNewWindow}`}
        >
          <GitHubIcon size={18} />
          <span>GitHub</span>
        </a>

        <a
          href={data.contacts.linkedin.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
          aria-label={`LinkedIn (${data.contacts.linkedin.label}), ${data.accessibility.opensNewWindow}`}
        >
          <LinkedInIcon size={18} />
          <span>LinkedIn</span>
        </a>
      </div>
    </div>
  );
}

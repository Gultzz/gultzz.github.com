import { ArrowUpRight } from "lucide-react";
import type { Portfolio } from "../../data/portfolio";
import { HalftoneWordmarkCanvas } from "../motion/halftone-wordmark-canvas";
import { PrismaticCtaButton } from "../motion/prismatic-cta-button";
import { Reveal } from "../motion/reveal";
import { ScrollWordsReveal } from "../motion/scroll-words-reveal";
import { BackToTop } from "../ui/back-to-top";
import { CopyButton } from "../ui/copy-button";
import { GitHubIcon, LinkedInIcon } from "../ui/social-icons";

interface HalftoneFooterProps {
  data: Portfolio;
}

export function HalftoneFooter({ data }: HalftoneFooterProps) {
  const year = new Date().getFullYear();
  const navHeading = data.locale === "pt" ? "Navegação" : "Navigation";
  const socialsHeading = data.locale === "pt" ? "Redes sociais" : "Socials";
  const homeLabel = data.locale === "pt" ? "Início" : "Home";

  return (
    <footer
      id="contact"
      className="hwf-footer"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="hwf-grid">
          <div className="hwf-lead">
            <ScrollWordsReveal
              as="h2"
              id="contact-title"
              text={data.contact.title}
              className="hwf-title"
              staggerMs={38}
            />
            <Reveal delay={0.08}>
              <p className="hwf-subtitle">{data.contact.intro}</p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="hwf-direct-list">
                <div className="hwf-direct-item">
                  <a
                    href={data.contacts.email.href}
                    className="hwf-direct-pill"
                  >
                    <span>{data.contacts.email.label}</span>
                    <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                  </a>
                  <CopyButton
                    value={data.contacts.email.label}
                    targetName="Email"
                    copyLabel={data.actions.copyValue}
                    copiedLabel={data.actions.copiedValue}
                  />
                </div>

                <div className="hwf-direct-item">
                  <a
                    href={data.contacts.phone.href}
                    className="hwf-direct-pill"
                  >
                    <span>{data.contacts.phone.label}</span>
                    <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                  </a>
                  <CopyButton
                    value={data.contacts.phone.label}
                    targetName={data.contact.phoneLabel}
                    copyLabel={data.actions.copyValue}
                    copiedLabel={data.actions.copiedValue}
                  />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="hwf-cv-row">
                <PrismaticCtaButton
                  href={data.contact.resumeFile}
                  label={data.actions.resume}
                  hoverLabel={data.actions.resumeHover}
                  ariaLabel={`${data.actions.resume}, ${data.accessibility.pdfDocument}, ${data.accessibility.opensNewWindow}`}
                />

                <a
                  href={data.actions.resumeOtherHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn"
                  aria-label={`${data.actions.resumeOtherLocale}, ${data.accessibility.opensNewWindow}`}
                >
                  <span>{data.actions.resumeOtherLocale}</span>
                  <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </Reveal>
          </div>

          <nav aria-label={navHeading}>
            <h3 className="hwf-col__title">{navHeading}</h3>
            <ul className="hwf-col__list" role="list">
              <li>
                <a href="#top" className="hwf-col__link">
                  {homeLabel}
                </a>
              </li>
              <li>
                <a href="#about" className="hwf-col__link">
                  {data.nav.about}
                </a>
              </li>
              <li>
                <a href="#experience" className="hwf-col__link">
                  {data.nav.experience}
                </a>
              </li>
              <li>
                <a href="#skills" className="hwf-col__link">
                  {data.nav.skills}
                </a>
              </li>
              <li>
                <a href="#projects" className="hwf-col__link">
                  {data.nav.projects}
                </a>
              </li>
              <li>
                <a href="#contact" className="hwf-col__link">
                  {data.nav.contact}
                </a>
              </li>
            </ul>
          </nav>

          <div>
            <h3 className="hwf-col__title">{socialsHeading}</h3>
            <ul className="hwf-col__list" role="list">
              <li>
                <a
                  href={data.contacts.linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hwf-col__link"
                  aria-label={`LinkedIn (${data.contacts.linkedin.label}), ${data.accessibility.opensNewWindow}`}
                >
                  <LinkedInIcon size={17} />
                  <span>{data.contacts.linkedin.label}</span>
                </a>
              </li>
              <li>
                <a
                  href={data.contacts.github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hwf-col__link"
                  aria-label={`GitHub (${data.contacts.github.label}), ${data.accessibility.opensNewWindow}`}
                >
                  <GitHubIcon size={17} />
                  <span>{data.contacts.github.label}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="hwf-meta-bar">
          <span>
            © {year} {data.name} — {data.footer.note}
          </span>
          <BackToTop label={data.actions.backToTop} />
        </div>
      </div>

      <HalftoneWordmarkCanvas word="SCHULTZ" />
    </footer>
  );
}

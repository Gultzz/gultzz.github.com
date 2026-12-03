import { Reveal } from "../motion/reveal";
import { ScrollWordsReveal } from "../motion/scroll-words-reveal";

interface SectionHeaderProps {
  index: string;
  title: string;
  id: string;
  description?: string;
}

export function SectionHeader({
  index,
  title,
  id,
  description,
}: SectionHeaderProps) {
  return (
    <header className="section-header">
      <div className="section-header__row">
        <span className="section-header__index" aria-hidden="true">
          {index} /
        </span>
        <ScrollWordsReveal
          as="h2"
          id={id}
          text={title}
          className="section-header__title"
          staggerMs={42}
        />
      </div>
      {description ? (
        <Reveal delay={0.08}>
          <p className="section-header__desc">{description}</p>
        </Reveal>
      ) : null}
      <div className="section-divider" aria-hidden="true">
        <span className="section-divider__mark" />
        <span className="section-divider__line" />
      </div>
    </header>
  );
}

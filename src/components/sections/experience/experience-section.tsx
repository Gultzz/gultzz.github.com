import type { Portfolio } from "../../../data/portfolio";
import { SectionHeader } from "../../ui/section-header";
import { ExperienceTimeline } from "./experience-timeline";

interface ExperienceSectionProps {
  data: Portfolio;
}

export function ExperienceSection({ data }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="portfolio-section"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <SectionHeader
          index={data.experience.index}
          title={data.experience.title}
          id="experience-title"
          description={data.experience.intro}
        />

        <ExperienceTimeline
          items={data.experience.items}
          currentBadge={data.experience.currentBadge}
          stackLabel={data.experience.stackLabel}
        />
      </div>
    </section>
  );
}

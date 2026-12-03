import type { Portfolio } from "../../../data/portfolio";
import { SectionHeader } from "../../ui/section-header";
import { LanguagesPanel } from "./languages-panel";
import { SkillsGrid } from "./skills-grid";
import { SoftSkillsStrip } from "./soft-skills-strip";

interface SkillsSectionProps {
  data: Portfolio;
}

export function SkillsSection({ data }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="portfolio-section"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <SectionHeader
          index={data.skills.index}
          title={data.skills.title}
          id="skills-title"
          description={data.skills.intro}
        />

        <SkillsGrid data={data} />

        <div className="skills-supplemental">
          <LanguagesPanel data={data} />
          <SoftSkillsStrip
            title={data.skills.softSkillsTitle}
            items={data.skills.softSkills}
          />
        </div>
      </div>
    </section>
  );
}

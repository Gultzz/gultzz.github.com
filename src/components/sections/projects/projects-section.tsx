import type { Portfolio } from "../../../data/portfolio";
import { SectionHeader } from "../../ui/section-header";
import { ProjectShowcaseCard } from "./project-showcase-card";

interface ProjectsSectionProps {
  data: Portfolio;
}

export function ProjectsSection({ data }: ProjectsSectionProps) {
  return (
    <section
      id="projects"
      className="portfolio-section"
      aria-labelledby="projects-title"
    >
      <div className="container">
        <SectionHeader
          index={data.projects.index}
          title={data.projects.title}
          id="projects-title"
          description={data.projects.intro}
        />

        <div className="projects-list">
          {data.projects.items.map((project, index) => (
            <ProjectShowcaseCard
              key={project.id}
              project={project}
              index={index}
              featuredLabel={data.projects.featuredLabel}
              opensNewWindow={data.accessibility.opensNewWindow}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

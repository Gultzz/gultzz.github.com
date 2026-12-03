"use client";

import { AnimatePresence } from "motion/react";
import { useMemo, useState } from "react";
import type { Portfolio } from "../../../data/portfolio";
import type { SkillCategory, SkillSort } from "../../../data/types";
import { SkillCard } from "./skill-card";
import { SkillsFilterBar } from "./skills-filter-bar";

interface SkillsGridProps {
  data: Portfolio;
}

export function SkillsGrid({ data }: SkillsGridProps) {
  const [category, setCategory] = useState<SkillCategory>("all");
  const [sort, setSort] = useState<SkillSort>("years");

  const visibleSkills = useMemo(() => {
    const filtered = data.skillItems.filter((skill) => {
      if (category !== "all" && skill.category !== category) return false;
      if (sort === "certified" && !skill.certificate) return false;
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "level") {
        return b.level - a.level || b.years - a.years;
      }
      if (sort === "certified") {
        return (
          Number(Boolean(b.certificate)) - Number(Boolean(a.certificate)) ||
          b.years - a.years
        );
      }
      return b.years - a.years || b.level - a.level;
    });
  }, [data.skillItems, category, sort]);

  return (
    <div>
      <SkillsFilterBar
        activeCategory={category}
        activeSort={sort}
        onCategoryChange={setCategory}
        onSortChange={setSort}
        categories={data.skills.categories}
        sortLabel={data.skills.sortLabel}
        sorts={data.skills.sorts}
      />

      <p className="skills-status" aria-live="polite">
        {visibleSkills.length} {data.skills.resultsSummary}
      </p>

      {visibleSkills.length === 0 ? (
        <div className="skills-empty" role="status">
          <p>{data.skills.emptyState}</p>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setCategory("all");
              setSort("years");
            }}
          >
            {data.skills.resetFilters}
          </button>
        </div>
      ) : (
        <ul className="skills-matrix" role="list">
          <AnimatePresence mode="popLayout">
            {visibleSkills.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
                locale={data.locale}
                categoryLabel={data.skills.categories[skill.category]}
                labels={{
                  years: data.skills.years,
                  year: data.skills.year,
                  level: data.skills.level,
                  certificate: data.skills.linkedInCertificate,
                }}
              />
            ))}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}

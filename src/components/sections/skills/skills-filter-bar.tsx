"use client";

import { m } from "motion/react";
import type { SkillCategory, SkillSort } from "../../../data/types";

interface SkillsFilterBarProps {
  activeCategory: SkillCategory;
  activeSort: SkillSort;
  onCategoryChange: (category: SkillCategory) => void;
  onSortChange: (sort: SkillSort) => void;
  categories: Readonly<Record<SkillCategory, string>>;
  sortLabel: string;
  sorts: Readonly<Record<SkillSort, string>>;
}

const CATEGORY_ORDER: readonly SkillCategory[] = [
  "all",
  "frontend",
  "mobile",
  "backend",
  "foundations",
];

const SORT_ORDER: readonly SkillSort[] = ["years", "level", "certified"];

export function SkillsFilterBar({
  activeCategory,
  activeSort,
  onCategoryChange,
  onSortChange,
  categories,
  sortLabel,
  sorts,
}: SkillsFilterBarProps) {
  return (
    <div className="skills-toolbar">
      <div className="skills-filter-group" role="group" aria-label="Filter">
        {CATEGORY_ORDER.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              className="filter-tab"
              aria-pressed={isActive}
              onClick={() => onCategoryChange(category)}
            >
              {isActive ? (
                <m.span
                  className="filter-tab__bg"
                  layoutId="skills-category-pill"
                  transition={{ type: "spring", stiffness: 440, damping: 34 }}
                  aria-hidden="true"
                />
              ) : null}
              <span className="filter-tab__label">{categories[category]}</span>
            </button>
          );
        })}
      </div>

      <div className="skills-sort-group" role="group" aria-label={sortLabel}>
        <span className="skills-sort-group__label">{sortLabel}:</span>
        {SORT_ORDER.map((sortKey) => (
          <button
            key={sortKey}
            type="button"
            className="sort-pill"
            aria-pressed={activeSort === sortKey}
            onClick={() => onSortChange(sortKey)}
          >
            {sorts[sortKey]}
          </button>
        ))}
      </div>
    </div>
  );
}

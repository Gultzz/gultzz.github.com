"use client";

import { Plus } from "lucide-react";
import { m } from "motion/react";
import { useCallback, useMemo, useRef, useState } from "react";
import type { Portfolio } from "../../data/portfolio";
import { useActiveSection } from "../../hooks/use-active-section";
import { BrandMonogram } from "../ui/brand-monogram";
import { LocaleSwitcher } from "../ui/locale-switcher";
import { ThemeToggle } from "../ui/theme-toggle";
import { StaggeredMenu } from "./staggered-menu";

interface TopNavBarProps {
  data: Portfolio;
}

const SECTION_IDS = [
  "about",
  "experience",
  "skills",
  "projects",
  "contact",
] as const;

export function TopNavBar({ data }: TopNavBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const activeSection = useActiveSection(SECTION_IDS);

  const navItems = useMemo(
    () => [
      { id: "about", index: "01", label: data.nav.about },
      { id: "experience", index: "02", label: data.nav.experience },
      { id: "skills", index: "03", label: data.nav.skills },
      { id: "projects", index: "04", label: data.nav.projects },
      { id: "contact", index: "05", label: data.nav.contact },
    ],
    [data.nav],
  );

  const handleClose = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header className="top-nav">
        <div className="container top-nav__inner">
          <BrandMonogram
            name={data.name}
            ariaLabel={data.accessibility.homeLink}
          />

          <nav className="top-nav__links" aria-label={data.navLabel}>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="top-nav__link"
                  data-active={isActive}
                  aria-current={isActive ? "location" : undefined}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <m.span
                      className="top-nav__active-line"
                      layoutId="top-nav-active-line"
                      transition={{
                        type: "spring",
                        stiffness: 460,
                        damping: 34,
                      }}
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          <div className="top-nav__controls">
            <LocaleSwitcher
              locale={data.locale}
              ariaLabel={data.accessibility.languageSwitcher}
            />
            <ThemeToggle
              switchToLightLabel={data.actions.switchToLight}
              switchToDarkLabel={data.actions.switchToDark}
            />
            <button
              ref={triggerRef}
              type="button"
              className="menu-trigger"
              aria-label={
                menuOpen ? data.actions.closeMenu : data.actions.openMenu
              }
              aria-expanded={menuOpen}
              aria-controls="staggered-navigation-drawer"
              onClick={() => setMenuOpen((prev) => !prev)}
            >
              <span>Menu</span>
              <Plus
                size={16}
                strokeWidth={2.2}
                className="menu-trigger__icon"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </header>

      <StaggeredMenu
        open={menuOpen}
        onClose={handleClose}
        activeSection={activeSection}
        navItems={navItems}
        data={data}
        triggerRef={triggerRef}
      />
    </>
  );
}

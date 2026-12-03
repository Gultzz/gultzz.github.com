"use client";

import { ArrowUpRight, X } from "lucide-react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { Portfolio } from "../../data/portfolio";
import { LocaleSwitcher } from "../ui/locale-switcher";
import { ThemeToggle } from "../ui/theme-toggle";

interface StaggeredMenuProps {
  open: boolean;
  onClose: () => void;
  activeSection: string;
  navItems: readonly { id: string; index: string; label: string }[];
  data: Portfolio;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function StaggeredMenu({
  open,
  onClose,
  activeSection,
  navItems,
  data,
  triggerRef,
}: StaggeredMenuProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!open) return;

    const triggerEl = triggerRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      triggerEl?.focus({ preventScroll: true });
    };
  }, [open, onClose, triggerRef]);

  const homeLabel = data.locale === "pt" ? "Início" : "Home";
  const closeLabel = data.locale === "pt" ? "Fechar" : "Close";
  const socialsTitle =
    data.locale === "pt" ? "Links & Currículo" : "Links & Resume";

  const fullNavItems = [
    { id: "top", index: "01", label: homeLabel },
    ...navItems.map((item, idx) => ({
      ...item,
      index: `0${idx + 2}`,
    })),
  ];

  return (
    <AnimatePresence>
      {open ? (
        <>
          <m.div
            className="stagger-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0.05 : 0.28 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {!reduced ? (
            <>
              <m.div
                className="stagger-curtain stagger-curtain--navy"
                initial={{ x: "100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
                aria-hidden="true"
              />
              <m.div
                className="stagger-curtain stagger-curtain--violet"
                initial={{ x: "100%" }}
                animate={{ x: "0%" }}
                exit={{ x: "100%" }}
                transition={{
                  duration: 0.44,
                  delay: 0.055,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-hidden="true"
              />
            </>
          ) : null}

          <m.div
            id="staggered-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={data.navLabel}
            className="stagger-panel"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{
              duration: reduced ? 0.05 : 0.48,
              delay: reduced ? 0 : 0.11,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className="stagger-panel__top">
              <span className="stagger-panel__eyebrow">{data.navLabel}</span>
              <button
                ref={closeBtnRef}
                type="button"
                className="stagger-panel__close"
                onClick={onClose}
                aria-label={data.actions.closeMenu}
              >
                <span>{closeLabel}</span>
                <X size={18} strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <nav className="stagger-panel__list" aria-label={data.navLabel}>
              {fullNavItems.map((item, idx) => (
                <div className="stagger-panel__item-clip" key={item.id}>
                  <m.a
                    href={`#${item.id}`}
                    className="stagger-panel__link"
                    data-active={activeSection === item.id}
                    onClick={onClose}
                    initial={reduced ? false : { y: "105%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.45,
                      delay: reduced ? 0 : 0.18 + idx * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <span>{item.label}</span>
                    <span className="stagger-panel__num" aria-hidden="true">
                      {item.index}
                    </span>
                  </m.a>
                </div>
              ))}
            </nav>

            <div className="stagger-panel__footer">
              <div>
                <p className="stagger-panel__socials-title">{socialsTitle}</p>
                <div className="stagger-panel__socials">
                  <a
                    href={data.contacts.github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stagger-panel__social-link"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                  </a>
                  <a
                    href={data.contacts.linkedin.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stagger-panel__social-link"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                  </a>
                  <a
                    href={data.contact.resumeFile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="stagger-panel__social-link"
                  >
                    <span>{data.actions.resume}</span>
                    <ArrowUpRight size={15} strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="stagger-panel__tools">
                <LocaleSwitcher
                  locale={data.locale}
                  ariaLabel={data.accessibility.languageSwitcher}
                />
                <ThemeToggle
                  switchToLightLabel={data.actions.switchToLight}
                  switchToDarkLabel={data.actions.switchToDark}
                />
              </div>
            </div>
          </m.div>
        </>
      ) : null}
    </AnimatePresence>
  );
}

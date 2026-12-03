"use client";

import { Moon, Sun } from "lucide-react";
import { AnimatePresence, m } from "motion/react";
import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY, type ThemeMode } from "../../lib/theme";

interface ThemeToggleProps {
  switchToLightLabel: string;
  switchToDarkLabel: string;
}

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  const mediaQuery = window.matchMedia("(prefers-color-scheme: light)");
  const onSchemeChange = (event: MediaQueryListEvent) => {
    try {
      if (localStorage.getItem(THEME_STORAGE_KEY)) return;
    } catch {
      // Ignore storage restrictions
    }
    const next: ThemeMode = event.matches ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    callback();
  };

  mediaQuery.addEventListener("change", onSchemeChange);
  return () => {
    observer.disconnect();
    mediaQuery.removeEventListener("change", onSchemeChange);
  };
}

function getClientTheme(): ThemeMode {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function getServerTheme(): ThemeMode {
  return "dark";
}

export function ThemeToggle({
  switchToLightLabel,
  switchToDarkLabel,
}: ThemeToggleProps) {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getClientTheme,
    getServerTheme,
  );

  const toggle = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.dataset.theme = next;
    root.style.colorScheme = next;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  };

  const label = theme === "dark" ? switchToLightLabel : switchToDarkLabel;

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={label}
    >
      <AnimatePresence mode="wait" initial={false}>
        <m.span
          key={theme}
          initial={{ opacity: 0, rotate: -35, scale: 0.75 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 35, scale: 0.75 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: "inline-flex" }}
        >
          {theme === "dark" ? (
            <Sun size={18} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Moon size={18} strokeWidth={1.75} aria-hidden="true" />
          )}
        </m.span>
      </AnimatePresence>
    </button>
  );
}

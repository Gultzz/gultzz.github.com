"use client";

import { locales, type Locale } from "../../data/types";

interface LocaleSwitcherProps {
  locale: Locale;
  ariaLabel: string;
}

export function LocaleSwitcher({ locale, ariaLabel }: LocaleSwitcherProps) {
  const handleSelect = (target: Locale) => {
    try {
      localStorage.setItem("gs-locale", target);
      if (target !== locale) {
        sessionStorage.setItem("gs-locale-switch", "1");
      }
    } catch {
      // Storage unavailable
    }
  };

  return (
    <nav className="locale-switcher" aria-label={ariaLabel}>
      {locales.map((item) => {
        const isCurrent = locale === item;
        return (
          <a
            key={item}
            href={`/${item}/`}
            hrefLang={item === "pt" ? "pt-BR" : "en"}
            aria-current={isCurrent ? "page" : undefined}
            className="locale-switcher__link"
            onClick={() => handleSelect(item)}
          >
            {isCurrent ? (
              <span className="locale-switcher__pill" aria-hidden="true" />
            ) : null}
            <span className="locale-switcher__label">{item.toUpperCase()}</span>
          </a>
        );
      })}
    </nav>
  );
}

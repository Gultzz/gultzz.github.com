import { locales, type Locale } from "../../data/types";

interface LocaleSwitcherProps {
  locale: Locale;
  ariaLabel: string;
}

export function LocaleSwitcher({ locale, ariaLabel }: LocaleSwitcherProps) {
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

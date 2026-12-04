/**
 * Blocking <head> script for locale pages (/pt/, /en/).
 * Always plays the opening intro animation on page open/reload unless the user
 * prefers reduced motion or just clicked the in-page PT/EN locale switcher.
 */
export const introInitScript = `(() => {
  try {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.dataset.introSkip = "1";
      return;
    }
    if (sessionStorage.getItem("gs-locale-switch") === "1") {
      sessionStorage.removeItem("gs-locale-switch");
      document.documentElement.dataset.introSkip = "1";
    }
  } catch {}
})();`;

/**
 * Blocking <head> script for / (root) so visitors never see a language-picker screen.
 * Uses saved manual locale if present, otherwise detects browser language automatically.
 */
export const rootLocaleRedirectScript = `(() => {
  try {
    const saved = localStorage.getItem("gs-locale");
    if (saved === "pt" || saved === "en") {
      window.location.replace("/" + saved + "/");
      return;
    }
  } catch {}
  const list =
    navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || "pt"];
  const primary = String(list[0] || "pt").toLowerCase();
  const target = primary.startsWith("pt") ? "/pt/" : "/en/";
  window.location.replace(target);
})();`;

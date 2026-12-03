export type ThemeMode = "dark" | "light";

export const THEME_STORAGE_KEY = "gs-portfolio-theme";

/**
 * Minimal blocking inline script executed before paint to prevent theme FOUC.
 * Defaults to the signature dark midnight brand theme unless the user saved light mode.
 */
export const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('${THEME_STORAGE_KEY}');
    var root = document.documentElement;
    var resolved = stored === 'light' ? 'light' : 'dark';
    root.dataset.theme = resolved;
    root.style.colorScheme = resolved;
  } catch (e) {}
})();
`;

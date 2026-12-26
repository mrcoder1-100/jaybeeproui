export const THEME_STORAGE_KEY = "advocatepro-theme";

export function getSavedIsDark(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark";
  } catch {
    return false;
  }
}

export function applyTheme(isDark: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  } catch {
    // ignore storage errors
  }
  document.documentElement.classList.toggle("dark", isDark);
}

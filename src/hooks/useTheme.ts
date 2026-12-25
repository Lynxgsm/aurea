import { useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

const STORAGE_KEY = "theme";
const root = document.documentElement;
const systemDark = matchMedia("(prefers-color-scheme: dark)");

function followSystem(onChange: () => void) {
  systemDark.addEventListener("change", onChange);
  return () => systemDark.removeEventListener("change", onChange);
}

/** Follows the system until the opposite theme is chosen. Going back to the system's theme follows it again. */
export function useTheme() {
  const systemIsDark = useSyncExternalStore(followSystem, () => systemDark.matches);
  // index.html reads the stored choice before the first paint.
  const [choice, setChoice] = useState(root.dataset.theme);
  const isDark = choice ? choice === "dark" : systemIsDark;

  const apply = () => {
    const next = isDark === systemIsDark ? (isDark ? "light" : "dark") : undefined;
    if (next) root.dataset.theme = next;
    else delete root.dataset.theme;
    try {
      if (next) localStorage.setItem(STORAGE_KEY, next);
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Storage can be blocked: the choice then lasts until the page closes.
    }
    flushSync(() => setChoice(next));
  };

  const toggle = () => {
    if (document.startViewTransition) document.startViewTransition(apply);
    else apply();
  };
  return { isDark, toggle };
}

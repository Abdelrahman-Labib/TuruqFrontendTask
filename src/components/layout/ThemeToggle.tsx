"use client";

/**
 * ThemeToggle — Client Component
 *
 * Toggles dark/light mode by:
 * 1. Reading the current data-theme from <html>
 * 2. Flipping it and writing the new value back to <html>
 * 3. Persisting the choice to localStorage under "turuq-theme"
 *
 * This works alongside the inline script in layout.tsx which applies
 * the saved preference before first paint (no flash, no hydration error).
 *
 * We use suppressHydrationWarning on the button so React doesn't complain
 * about aria-label differing between SSR (unknown theme) and client
 * (theme read from localStorage).
 */

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./ThemeToggle.module.css";

const STORAGE_KEY = "turuq-theme";

type Theme = "dark" | "light";

function getDocumentTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  return (document.documentElement.getAttribute("data-theme") as Theme) ?? "dark";
}

export default function ThemeToggle() {
  /**
   * Lazy initialiser: on first render in the browser, read the theme that
   * the inline script already applied to <html>. On the server this returns
   * "dark" (the default). We use suppressHydrationWarning on the button to
   * tell React not to complain if the aria-label differs between server and
   * client on the very first paint.
   */
  const [theme, setTheme] = useState<Theme>(() =>
    typeof window !== "undefined" ? getDocumentTheme() : "dark"
  );

  // Keep state in sync with the <html> attribute in case it changes externally
  useEffect(() => {
    setTheme(getDocumentTheme());
  }, []);

  const isDark = theme === "dark";

  function toggleTheme() {
    const next: Theme = isDark ? "light" : "dark";
    // 1. Apply to DOM immediately — CSS variables flip via [data-theme]
    document.documentElement.setAttribute("data-theme", next);
    // 2. Persist for next page load (inline script in layout reads this)
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {
      // Private browsing / storage blocked — silently ignore
    }
    // 3. Update local state so the icon re-renders
    setTheme(next);
  }

  return (
    <button
      className={styles.toggle}
      onClick={toggleTheme}
      /*
       * suppressHydrationWarning: the server renders aria-label="Switch to light mode"
       * (because default theme is dark). After the inline script runs on the client,
       * the real theme is read from localStorage. If the user's pref is "light",
       * the client would render "Switch to dark mode". This prop tells React to
       * accept the client value without treating it as an error.
       */
      suppressHydrationWarning
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      id="theme-toggle-btn"
    >
      <span className={styles.iconWrap} aria-hidden="true">
        {isDark ? (
          <Sun size={15} strokeWidth={2} />
        ) : (
          <Moon size={15} strokeWidth={2} />
        )}
      </span>
      <span className={styles.label} suppressHydrationWarning>
        {isDark ? "Light mode" : "Dark mode"}
      </span>
    </button>
  );
}

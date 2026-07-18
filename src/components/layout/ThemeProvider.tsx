"use client";

/**
 * ThemeProvider — Client Component
 *
 * Wraps the app with next-themes ThemeProvider.
 * Must be a Client Component (uses context under the hood).
 * `attribute="data-theme"` → sets data-theme on <html> to match our CSS vars.
 * `defaultTheme="dark"` → defaults to dark mode.
 * `enableSystem={false}` → we control the theme, not the OS preference.
 * `storageKey="turuq-theme"` → persists choice in localStorage.
 */

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function ThemeProvider({ children }: Props) {
  return (
    <NextThemesProvider
      attribute="data-theme"
      defaultTheme="dark"
      enableSystem={false}
      storageKey="turuq-theme"
    >
      {children}
    </NextThemesProvider>
  );
}

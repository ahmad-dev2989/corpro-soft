"use client";

import { ThemeProvider as NextThemes } from "next-themes";

/**
 * Theme state via next-themes: writes data-theme on <html>, persists the
 * choice in localStorage, and injects a pre-hydration script so the first
 * paint is already the right theme (no flash).
 *
 * Dark is the brand-primary theme, so it's the default rather than the
 * OS preference; the toggle is an explicit invitation to switch.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemes
      attribute="data-theme"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      {children}
    </NextThemes>
  );
}

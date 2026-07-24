"use client";

import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "motion/react";
import { Sun, Moon } from "lucide-react";
import { EASE_EXPO_OUT } from "@/lib/motion";
import { useMounted } from "@/lib/use-mounted";

/**
 * Sun/moon toggle. The icons rotate/scale through the swap, and the
 * toggle briefly attaches .theme-anim to <html> so every surface color
 * crossfades with it (see globals.css).
 *
 * Renders a neutral placeholder until mounted: the server doesn't know
 * the stored theme, so painting an icon before hydration would risk a
 * mismatch flash.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const isLight = resolvedTheme === "light";

  const toggle = () => {
    const html = document.documentElement;
    html.classList.add("theme-anim");
    setTheme(isLight ? "dark" : "light");
    window.setTimeout(() => html.classList.remove("theme-anim"), 400);
  };

  return (
    <button
      onClick={toggle}
      aria-label={mounted && isLight ? "Switch to dark theme" : "Switch to light theme"}
      className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-muted transition-colors duration-200 hover:text-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        {mounted && (
          <motion.span
            key={isLight ? "sun" : "moon"}
            initial={{ rotate: -90, scale: 0.4, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            exit={{ rotate: 90, scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_EXPO_OUT }}
            className="flex"
          >
            {isLight ? (
              <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
            ) : (
              <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} aria-hidden />
            )}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

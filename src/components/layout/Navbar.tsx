"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { EASE_EXPO_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const NAV = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Fixed nav that condenses into a frosted bar once scrolled off the fold.
 * The blur only mounts after scroll, so the hero's first paint isn't
 * paying for a full-width backdrop-filter it doesn't need.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE_EXPO_OUT, delay: 0.2 }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500",
          scrolled
            ? "glass glass-blur mt-3 h-14 max-w-5xl rounded-full border border-line bg-base/60"
            : "h-20"
        )}
      >
        <Link
          href="/"
          className="text-[15px] font-semibold tracking-tight"
          aria-label="Corpro Soft — home"
        >
          Corpro<span className="text-accent-ink">Soft</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative rounded-full px-4 py-2 text-sm transition-colors duration-200",
                  active ? "text-ink" : "text-muted hover:text-ink"
                )}
              >
                {item.label}
                {/* Active-route dot glides between links via shared layoutId. */}
                {active && (
                  <motion.span
                    layoutId="nav-active-dot"
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    className="absolute inset-x-4 -bottom-px h-px bg-gradient-to-r from-accent to-violet"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <Button href="/contact" size="sm">
            Start a project
          </Button>
        </div>

        {/* Mobile: theme toggle + menu button */}
        <div className="flex items-center gap-1 md:hidden">
          <ThemeToggle />
          <button
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-muted md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          <span className="relative block h-4 w-5">
            <span
              className={cn(
                "absolute left-0 block h-px w-full bg-current transition-all duration-300",
                open ? "top-2 rotate-45" : "top-1"
              )}
            />
            <span
              className={cn(
                "absolute left-0 block h-px w-full bg-current transition-all duration-300",
                open ? "top-2 -rotate-45" : "top-3"
              )}
            />
          </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE_EXPO_OUT }}
            className="glass glass-blur mx-4 mt-2 rounded-2xl border border-line bg-base/85 p-4 md:hidden"
            aria-label="Mobile"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[48px] items-center rounded-xl px-4 text-sm text-muted transition-colors hover:bg-wash/5 hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

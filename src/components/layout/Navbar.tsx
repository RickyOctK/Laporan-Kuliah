"use client";

import { useState, useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "framer-motion";
import { useScrollProgress } from "@/hooks/useScrollProgress";
import { NAV_LINKS, getActiveNavId } from "@/lib/constants";
import { scrollToSection } from "@/lib/scroll";
import { SunIcon, MoonIcon } from "@/components/icons";

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress();
  const { theme, setTheme } = useTheme();
  const activeNavId = getActiveNavId(activeSection);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!menuOpen) return;

    const drawer = drawerRef.current;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const getFocusable = () =>
      drawer
        ? Array.from(drawer.querySelectorAll<HTMLElement>("button, a[href]"))
        : [];

    getFocusable()[0]?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !drawer?.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !drawer?.contains(active)) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 h-[3px] z-[100] bg-gradient-to-r from-pk-red to-pk-gold transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
      />

      <header className="fixed top-0 left-0 right-0 z-50 bg-surface-light/80 dark:bg-bg-dark/80 backdrop-blur-md border-b border-border-light dark:border-border-dark shadow-clay-sm dark:shadow-clay-sm-dark">
        <nav className="container-main flex items-center justify-between gap-2 h-16">
          <button
            type="button"
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-2 group shrink-0"
          >
            <span className="font-display text-lg font-bold text-text-primary dark:text-text-dark-primary group-hover:text-pk-red transition-colors whitespace-nowrap">
              Laporan Kuliah
            </span>
          </button>

          <ul className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-2 xl:px-2.5 py-1.5 text-[13px] font-semibold rounded-full transition-colors whitespace-nowrap ${
                    activeNavId === link.id
                      ? "text-pk-red"
                      : "text-text-secondary dark:text-text-dark-secondary hover:text-text-primary dark:hover:text-text-dark-primary"
                  }`}
                >
                  {link.label}
                  {activeNavId === link.id && (
                    <motion.div
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-2 right-2 xl:left-2.5 xl:right-2.5 h-0.5 bg-pk-red rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3 shrink-0">
            {mounted && (
              <button
                type="button"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="relative w-14 h-7 rounded-full shadow-clay-inner dark:shadow-clay-inner-dark bg-bg-light dark:bg-surface-dark flex items-center px-0.5 transition-colors"
                aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
                aria-pressed={theme === "dark"}
              >
                <motion.div
                  className="w-6 h-6 rounded-full bg-surface-light dark:bg-surface-dark shadow-clay-md dark:shadow-clay-md-dark flex items-center justify-center"
                  animate={{ x: theme === "dark" ? 28 : 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                >
                  {theme === "dark" ? (
                    <MoonIcon className="w-3.5 h-3.5 text-pk-gold" />
                  ) : (
                    <SunIcon className="w-3.5 h-3.5 text-pk-gold" />
                  )}
                </motion.div>
              </button>
            )}

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-md shadow-clay-sm dark:shadow-clay-sm-dark bg-surface-light dark:bg-surface-dark"
              aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="w-5 h-0.5 bg-text-primary dark:bg-text-dark-primary rounded-full"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-5 h-0.5 bg-text-primary dark:bg-text-dark-primary rounded-full"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="w-5 h-0.5 bg-text-primary dark:bg-text-dark-primary rounded-full"
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm lg:hidden"
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              ref={drawerRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 400, damping: 35 }}
              className="fixed top-0 right-0 bottom-0 z-40 w-64 bg-surface-light dark:bg-surface-dark shadow-clay-lg dark:shadow-clay-lg-dark lg:hidden pt-20 px-6"
            >
              <ul className="flex flex-col gap-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.id)}
                      className={`w-full text-left px-4 py-2.5 rounded-md text-sm font-semibold transition-colors ${
                        activeNavId === link.id
                          ? "bg-pk-red/10 text-pk-red"
                          : "text-text-secondary dark:text-text-dark-secondary hover:bg-bg-light dark:hover:bg-bg-dark"
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

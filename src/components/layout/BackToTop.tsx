"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpIcon } from "@/components/icons";
import { prefersReducedMotion } from "@/lib/scroll";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setVisible(window.scrollY > 300);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          type="button"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: prefersReducedMotion() ? "auto" : "smooth",
            })
          }
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-surface-light dark:bg-surface-dark shadow-clay-md dark:shadow-clay-md-dark flex items-center justify-center hover:shadow-clay-lg dark:hover:shadow-clay-lg-dark transition-shadow group"
          aria-label="Kembali ke atas"
        >
          <ArrowUpIcon className="w-5 h-5 text-text-muted dark:text-text-dark-muted group-hover:text-pk-red transition-colors group-hover:rotate-[360deg] duration-300" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

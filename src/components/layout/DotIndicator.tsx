"use client";

import { motion } from "framer-motion";
import { useActiveSection } from "@/hooks/useActiveSection";
import { SECTION_IDS } from "@/lib/constants";

export function DotIndicator() {
  const activeSection = useActiveSection();

  return (
    <nav
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-3"
      aria-label="Section navigation"
    >
      {SECTION_IDS.map((id, i) => {
        const isActive = activeSection === id;
        return (
          <button
            key={id}
            onClick={() =>
              document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
            }
            className="relative group"
            aria-label={`Navigasi ke section ${i + 1}`}
          >
            <motion.div
              animate={{
                scale: isActive ? 1.4 : 1,
                backgroundColor: isActive ? "#E87474" : "#9B8E7E",
              }}
              className="w-2.5 h-2.5 rounded-full transition-shadow"
              style={{
                boxShadow: isActive
                  ? "0 0 8px rgba(232, 116, 116, 0.4)"
                  : undefined,
              }}
            />
            <span className="absolute right-6 top-1/2 -translate-y-1/2 px-2 py-0.5 text-[10px] font-mono text-white bg-text-primary dark:bg-text-dark-primary rounded-md opacity-0 group-hover:opacity-100 whitespace-nowrap pointer-events-none transition-opacity">
              Section {i + 1}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

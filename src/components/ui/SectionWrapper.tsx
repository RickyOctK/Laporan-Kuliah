"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface SectionWrapperProps {
  id: string;
  children: React.ReactNode;
  className?: string;
  alt?: boolean;
}

export function SectionWrapper({
  id,
  children,
  className = "",
  alt = false,
}: SectionWrapperProps) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px 0px" });
  const reduced = useReducedMotion();

  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : { opacity: 0 }}
      transition={
        reduced ? { duration: 0 } : { duration: 0.5, ease: "easeOut" }
      }
      className={`py-16 md:py-20 ${
        alt
          ? "bg-surface-light dark:bg-surface-dark border-y border-border-light dark:border-border-dark"
          : ""
      } ${className}`}
    >
      {children}
    </motion.section>
  );
}

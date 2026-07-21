"use client";

import { type HTMLMotionProps, motion } from "framer-motion";

interface ClayCardProps extends HTMLMotionProps<"div"> {
  elevated?: boolean;
  pressed?: boolean;
}

export function ClayCard({
  elevated = false,
  pressed = false,
  className = "",
  children,
  ...props
}: ClayCardProps) {
  const base =
    "rounded-lg bg-surface-light dark:bg-surface-dark transition-shadow duration-200";
  const shadow = pressed
    ? "shadow-clay-inner dark:shadow-clay-inner-dark"
    : elevated
    ? "shadow-clay-lg dark:shadow-clay-lg-dark"
    : "shadow-clay-md dark:shadow-clay-md-dark hover:shadow-clay-lg dark:hover:shadow-clay-lg-dark";

  return (
    <motion.div
      className={`${base} ${shadow} ${className}`}
      whileHover={pressed ? undefined : { y: -2 }}
      transition={{ duration: 0.2 }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

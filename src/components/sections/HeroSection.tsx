"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SITE_CONFIG } from "@/lib/constants";

const chipLabels = [
  "Mahasiswa Beasiswa",
  "Administrasi Publik",
  "IP 4.00",
  "Pemuda Katolik",
];

export function HeroSection() {
  const reduced = useReducedMotion();

  const fadeUp = (delay: number) =>
    ({
      initial: reduced ? {} : { opacity: 0, y: 12 },
      animate: reduced ? {} : { opacity: 1, y: 0 },
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.5, delay, ease: "easeOut" as const },
    }) as const;

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center pt-16 py-16 md:py-20"
    >
      <div className="container-main">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={reduced ? {} : { opacity: 0, scale: 0.85 }}
            animate={reduced ? {} : { opacity: 1, scale: 1 }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 0.4, delay: 0.05, ease: "easeOut" }
            }
            className="flex items-center justify-center gap-6 mb-8"
          >
            <div className="relative w-14 h-14 md:w-16 md:h-16">
              <Image
                src="/logos/logo-pemuda-katolik.png"
                alt="Logo Pemuda Katolik"
                fill
                className="object-contain"
                priority
              />
            </div>
            <div className="relative w-14 h-14 md:w-16 md:h-16">
              <Image
                src="/logos/logo-untag.png"
                alt="Logo UNTAG Surabaya"
                fill
                className="object-contain"
                priority
              />
            </div>
          </motion.div>

          <motion.div {...fadeUp(0.15)}>
            <span className="section-label">Laporan Perkembangan Studi</span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.25)}
            className="font-display text-[36px] md:text-[48px] font-extrabold text-text-primary dark:text-text-dark-primary leading-tight mb-4"
            style={{ letterSpacing: "-0.015em" }}
          >
            Laporan Perkembangan
            <br />
            Kuliah
          </motion.h1>

          <motion.div {...fadeUp(0.35)} className="space-y-1 mb-6">
            <p className="font-display text-xl md:text-2xl font-bold text-pk-red">
              {SITE_CONFIG.author}
            </p>
            <p className="text-sm text-text-secondary dark:text-text-dark-secondary">
              {SITE_CONFIG.program}, {SITE_CONFIG.faculty}
            </p>
            <p className="text-sm text-text-secondary dark:text-text-dark-secondary">
              {SITE_CONFIG.university}
            </p>
          </motion.div>

          <motion.div {...fadeUp(0.45)} className="mb-8">
            <Badge variant="outline">{SITE_CONFIG.role}</Badge>
            <p className="text-xs text-text-muted dark:text-text-dark-muted mt-2">
              {SITE_CONFIG.organization}
            </p>
          </motion.div>

          <motion.div
            {...fadeUp(0.55)}
            className="flex flex-wrap justify-center gap-2"
          >
            {chipLabels.map((label, i) => (
              <motion.span
                key={label}
                {...fadeUp(0.55 + i * 0.04)}
                className="px-4 py-2 rounded-full bg-surface-light dark:bg-surface-dark shadow-clay-sm dark:shadow-clay-sm-dark text-xs font-semibold text-text-secondary dark:text-text-dark-secondary border border-border-light-alt dark:border-border-dark"
              >
                {label}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

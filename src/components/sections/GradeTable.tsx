"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { Badge } from "@/components/ui/Badge";
import { TrophyIcon, StarIcon } from "@/components/icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { SemesterGrades } from "@/data/grades";

interface GradeTableProps {
  id: string;
  grades: SemesterGrades;
  alt?: boolean;
}

export function GradeTable({ id, grades, alt = false }: GradeTableProps) {
  const reduced = useReducedMotion();

  return (
    <SectionWrapper id={id} alt={alt}>
      <div className="container-main">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="section-label">{grades.label}</span>
            <h2 className="section-title mt-1">Laporan Nilai Akademik</h2>
            <p className="section-desc">
              Berikut adalah capaian nilai untuk {grades.label} dengan total{" "}
              {grades.totalSks} SKS.
            </p>
            <SectionDivider className="mt-4" />
          </div>

          <motion.div
            initial={reduced ? {} : { opacity: 0, scale: 0.8 }}
            whileInView={reduced ? {} : { opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={
              reduced ? { duration: 0 } : { duration: 0.5, delay: 0.1 }
            }
            className="flex items-center justify-center gap-4 mb-8"
          >
            <TrophyIcon className="w-7 h-7 text-pk-gold" />
            <div className="text-center">
              <p className="text-xs text-text-muted dark:text-text-dark-muted font-mono uppercase tracking-wider">
                Indeks Prestasi
              </p>
              <motion.p
                initial={reduced ? {} : { scale: 1 }}
                whileInView={
                  reduced ? {} : { scale: [1, 1.05, 1] }
                }
                viewport={{ once: true }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.6, delay: 0.6, ease: "easeInOut" }
                }
                className="font-display text-[56px] md:text-[64px] font-extrabold text-pk-green leading-none"
              >
                {grades.ip.toFixed(2)}
              </motion.p>
              <Badge variant="green" className="mt-1">
                IP {grades.ip.toFixed(2)} dari 4.00
              </Badge>
            </div>
            <StarIcon className="w-7 h-7 text-pk-gold" />
          </motion.div>

          <div className="rounded-lg bg-surface-light dark:bg-surface-dark shadow-clay-md dark:shadow-clay-md-dark overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border-light dark:border-border-dark bg-bg-light dark:bg-bg-dark">
                    <th className="px-3 py-3 text-left font-mono text-[10px] text-text-muted dark:text-text-dark-muted uppercase tracking-wider w-10">
                      No
                    </th>
                    <th className="px-3 py-3 text-left font-mono text-[10px] text-text-muted dark:text-text-dark-muted uppercase tracking-wider w-24">
                      Kode MK
                    </th>
                    <th className="px-3 py-3 text-left font-mono text-[10px] text-text-muted dark:text-text-dark-muted uppercase tracking-wider">
                      Mata Kuliah
                    </th>
                    <th className="px-3 py-3 text-center font-mono text-[10px] text-text-muted dark:text-text-dark-muted uppercase tracking-wider w-16">
                      SKS
                    </th>
                    <th className="px-3 py-3 text-center font-mono text-[10px] text-text-muted dark:text-text-dark-muted uppercase tracking-wider w-16">
                      Nilai
                    </th>
                    <th className="px-3 py-3 text-center font-mono text-[10px] text-text-muted dark:text-text-dark-muted uppercase tracking-wider w-16">
                      Bobot
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {grades.courses.map((course, i) => (
                    <motion.tr
                      key={course.code}
                      initial={reduced ? {} : { opacity: 0, x: -10 }}
                      whileInView={reduced ? {} : { opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={
                        reduced
                          ? { duration: 0 }
                          : { duration: 0.3, delay: 0.3 + i * 0.06 }
                      }
                      className="border-b border-border-light dark:border-border-dark last:border-b-0 hover:bg-surface-hover dark:hover:bg-surface-dark-hover transition-colors group"
                    >
                      <td className="px-3 py-2.5 text-text-muted dark:text-text-dark-muted font-mono text-xs text-center">
                        {course.no}
                      </td>
                      <td className="px-3 py-2.5 font-mono text-[11px] text-text-muted dark:text-text-dark-muted">
                        {course.code}
                      </td>
                      <td className="px-3 py-2.5 text-text-primary dark:text-text-dark-primary font-semibold text-[13px]">
                        {course.name}
                      </td>
                      <td className="px-3 py-2.5 text-center text-text-secondary dark:text-text-dark-secondary text-xs">
                        {course.sks}
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-pk-green/15 dark:bg-pk-green/20 text-pk-green font-bold text-xs">
                          {course.grade}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-center text-text-secondary dark:text-text-dark-secondary font-mono text-xs">
                        {course.weight}
                      </td>
                    </motion.tr>
                  ))}
                  <tr className="bg-bg-light dark:bg-bg-dark font-bold">
                    <td
                      colSpan={3}
                      className="px-3 py-3 text-text-primary dark:text-text-dark-primary text-[13px]"
                    >
                      Total dari {grades.courses.length} Mata Kuliah
                    </td>
                    <td className="px-3 py-3 text-center text-text-primary dark:text-text-dark-primary">
                      {grades.totalSks}
                    </td>
                    <td className="px-3 py-3"></td>
                    <td className="px-3 py-3 text-center text-text-primary dark:text-text-dark-primary font-mono">
                      {grades.totalWeight.toFixed(2)}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-center text-xs text-text-muted dark:text-text-dark-muted font-mono mt-4">
            Maksimum Kredit Semester Depan: {grades.maxSksNext} SKS
          </p>
        </div>
      </div>
    </SectionWrapper>
  );
}

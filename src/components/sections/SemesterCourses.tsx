"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ClayCard } from "@/components/ui/ClayCard";
import { Badge } from "@/components/ui/Badge";
import { AcademicIcon } from "@/components/icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Course } from "@/data/courses";

interface SemesterCoursesProps {
  id: string;
  semester: number;
  label: string;
  period: string;
  courses: Course[];
  alt?: boolean;
}

export function SemesterCourses({
  id,
  semester,
  label,
  period,
  courses,
  alt = false,
}: SemesterCoursesProps) {
  const reduced = useReducedMotion();

  return (
    <SectionWrapper id={id} alt={alt}>
      <div className="container-main">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="section-label">{label}</span>
            <h2 className="section-title mt-1">
              Mata Kuliah Semester {semester}
            </h2>
            <p className="section-desc">
              Periode perkuliahan dimulai pada {period}. Terdapat{" "}
              {courses.length} mata kuliah yang ditempuh dengan total{" "}
              {courses.reduce((s, c) => s + c.sks, 0)} SKS.
            </p>
            <SectionDivider className="mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {courses.map((course, i) => (
              <motion.div
                key={course.code ?? `${course.name}-${i}`}
                initial={reduced ? {} : { opacity: 0, scale: 0.95 }}
                whileInView={reduced ? {} : { opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.4, delay: i * 0.08, ease: "easeOut" }
                }
              >
                <ClayCard className="p-5 h-full flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-md bg-pk-red/10 dark:bg-pk-red/20 flex items-center justify-center shrink-0 mt-0.5">
                        <AcademicIcon className="w-4 h-4 text-pk-red" />
                      </div>
                      <div>
                        <h3 className="font-display text-[15px] font-bold text-text-primary dark:text-text-dark-primary leading-snug">
                          {course.name}
                        </h3>
                        {course.code && (
                          <p className="font-mono text-[10px] text-text-muted dark:text-text-dark-muted mt-0.5">
                            {course.code}
                          </p>
                        )}
                      </div>
                    </div>
                    <Badge variant="cream" className="shrink-0 whitespace-nowrap">{course.sks} SKS</Badge>
                  </div>
                  <p className="text-xs text-text-secondary dark:text-text-dark-secondary pl-12">
                    Diampu oleh {course.lecturer}
                  </p>
                </ClayCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

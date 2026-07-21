"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { UsersIcon, CheckIcon } from "@/components/icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { SITE_CONFIG } from "@/lib/constants";
import type { OrgActivity } from "@/data/organization";

interface OrganizationSectionProps {
  id: string;
  activities: OrgActivity[];
  alt?: boolean;
}

export function OrganizationSection({
  id,
  activities,
  alt = false,
}: OrganizationSectionProps) {
  const reduced = useReducedMotion();

  return (
    <SectionWrapper id={id} alt={alt}>
      <div className="container-main">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <span className="section-label">Organisasi</span>
            <h2 className="section-title mt-1">Aktivitas Organisasi</h2>
            <p className="section-desc">
              Selain menjalankan kewajiban akademik, pengabdian kepada{" "}
              {SITE_CONFIG.organization} tetap dijalankan.
            </p>
            <SectionDivider className="mt-4" />
          </div>

          <div className="space-y-3">
            {activities.map((activity, i) => (
              <motion.div
                key={i}
                initial={reduced ? {} : { opacity: 0, x: -15 }}
                whileInView={reduced ? {} : { opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { duration: 0.3, delay: i * 0.08 }
                }
                className="flex items-start gap-3 p-4 rounded-md bg-surface-light dark:bg-surface-dark shadow-clay-sm dark:shadow-clay-sm-dark hover:shadow-clay-md dark:hover:shadow-clay-md-dark transition-shadow"
              >
                <motion.div
                  initial={reduced ? {} : { rotate: -90, opacity: 0 }}
                  whileInView={reduced ? {} : { rotate: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={
                    reduced
                      ? { duration: 0 }
                      : { duration: 0.3, delay: i * 0.08 + 0.1 }
                  }
                  className="w-6 h-6 rounded-full bg-pk-green/15 dark:bg-pk-green/20 flex items-center justify-center shrink-0 mt-0.5"
                >
                  <CheckIcon className="w-3.5 h-3.5 text-pk-green" />
                </motion.div>
                <div>
                  <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed">
                    {activity.description}
                  </p>
                  {activity.date && (
                    <p className="text-xs text-text-muted dark:text-text-dark-muted font-mono mt-1">
                      {activity.date}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={reduced ? {} : { opacity: 0 }}
            whileInView={reduced ? {} : { opacity: 1 }}
            viewport={{ once: true }}
            transition={
              reduced ? { duration: 0 } : { duration: 0.4, delay: 0.6 }
            }
            className="mt-8 p-5 rounded-lg bg-pk-red/5 dark:bg-pk-red/10 border border-pk-red/10 dark:border-pk-red/20 text-center"
          >
            <UsersIcon className="w-6 h-6 text-pk-red mx-auto mb-2" />
            <p className="font-display text-sm font-bold text-pk-red">
              {SITE_CONFIG.role}
            </p>
            <p className="text-xs text-text-muted dark:text-text-dark-muted mt-1">
              {SITE_CONFIG.organization}
            </p>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ClayCard } from "@/components/ui/ClayCard";
import { Badge } from "@/components/ui/Badge";
import { MediaEmbed } from "@/components/ui/MediaEmbed";
import { MapPinIcon, AcademicIcon } from "@/components/icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Achievement } from "@/data/achievements";

interface FieldProjectSectionProps {
  id: string;
  project: {
    title: string;
    description: string;
    date: string;
    location: string;
    media: Achievement["media"];
  };
  alt?: boolean;
}

export function FieldProjectSection({
  id,
  project,
  alt = false,
}: FieldProjectSectionProps) {
  const reduced = useReducedMotion();

  return (
    <SectionWrapper id={id} alt={alt}>
      <div className="container-main">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="section-label">Project Lapangan</span>
            <h2 className="section-title mt-1">Outcome Based Education</h2>
            <p className="section-desc">
              Implementasi pembelajaran berbasis luaran melalui observasi
              langsung di masyarakat.
            </p>
            <SectionDivider className="mt-4" />
          </div>

          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 30 }}
            whileInView={reduced ? {} : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={reduced ? { duration: 0 } : { duration: 0.5 }}
          >
            <ClayCard className="p-6 md:p-8">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 rounded-md bg-pk-green/20 flex items-center justify-center shrink-0">
                  <AcademicIcon className="w-5 h-5 text-pk-green" />
                </div>
                <div>
                  <h3 className="font-display text-lg md:text-xl font-bold text-text-primary dark:text-text-dark-primary">
                    {project.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1.5">
                    <Badge variant="green">{project.date}</Badge>
                    <span className="flex items-center gap-1 text-xs text-text-muted dark:text-text-dark-muted">
                      <MapPinIcon className="w-3 h-3" />
                      {project.location}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-6">
                {project.description}
              </p>

              {project.media.length > 0 && (
                <div className="max-w-2xl mx-auto">
                  <MediaEmbed
                    type={project.media[0].type}
                    mediaId={project.media[0].mediaId}
                    caption={project.media[0].caption}
                  />
                </div>
              )}
            </ClayCard>
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

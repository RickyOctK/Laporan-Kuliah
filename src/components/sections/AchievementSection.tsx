"use client";

import { motion } from "framer-motion";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ClayCard } from "@/components/ui/ClayCard";
import { Badge } from "@/components/ui/Badge";
import { MediaEmbed } from "@/components/ui/MediaEmbed";
import { TrophyIcon, MapPinIcon } from "@/components/icons";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { Achievement } from "@/data/achievements";

interface AchievementSectionProps {
  id: string;
  achievements: Achievement[];
  alt?: boolean;
}

export function AchievementSection({
  id,
  achievements,
  alt = false,
}: AchievementSectionProps) {
  return (
    <SectionWrapper id={id} alt={alt}>
      <div className="container-main">
        <div className="max-w-4xl mx-auto">
          {achievements.map((ach, aIdx) => (
            <div key={aIdx} className={aIdx > 0 ? "mt-16" : ""}>
              {aIdx === 0 && (
                <div className="text-center mb-10">
                  <span className="section-label">Prestasi &amp; Aktivitas</span>
                  <h2 className="section-title mt-1">Capaian Akademik</h2>
                  <SectionDivider className="mt-4" />
                </div>
              )}
              <AchievementCard achievement={ach} index={aIdx} />
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

function AchievementCard({
  achievement,
  index,
}: {
  achievement: Achievement;
  index: number;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? {} : { opacity: 0, y: 30 }}
      whileInView={reduced ? {} : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={
        reduced
          ? { duration: 0 }
          : { duration: 0.5, delay: index * 0.15, ease: "easeOut" }
      }
    >
      <ClayCard className="p-6 md:p-8">
        <div className="flex items-start gap-3 mb-4">
          <div className="w-10 h-10 rounded-md bg-pk-gold/20 flex items-center justify-center shrink-0 shadow-clay-sm dark:shadow-clay-sm-dark">
            <TrophyIcon className="w-5 h-5 text-pk-gold-dark dark:text-pk-gold" />
          </div>
          <div>
            <h3 className="font-display text-lg md:text-xl font-bold text-text-primary dark:text-text-dark-primary">
              {achievement.title}
            </h3>
            <div className="flex flex-wrap items-center gap-2 mt-1.5">
              <Badge variant="gold">{achievement.date}</Badge>
              {achievement.location && (
                <span className="flex items-center gap-1 text-xs text-text-muted dark:text-text-dark-muted">
                  <MapPinIcon className="w-3 h-3" />
                  {achievement.location}
                </span>
              )}
            </div>
          </div>
        </div>

        <p className="text-sm text-text-secondary dark:text-text-dark-secondary leading-relaxed mb-6">
          {achievement.description}
        </p>

        {achievement.media.length > 0 && (
          <div
            className={
              achievement.media.length === 1
                ? "max-w-2xl mx-auto mb-4"
                : "grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4"
            }
          >
            {achievement.media.map((m, i) => (
              <MediaEmbed
                key={i}
                type={m.type}
                mediaId={m.mediaId}
                caption={m.caption}
              />
            ))}
          </div>
        )}

        {achievement.externalLink && (
          <a
            href={achievement.externalLink.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-pk-red hover:underline"
          >
            {achievement.externalLink.label} &rarr;
          </a>
        )}
      </ClayCard>
    </motion.div>
  );
}

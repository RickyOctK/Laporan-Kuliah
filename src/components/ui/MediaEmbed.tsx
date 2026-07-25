"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { MediaSkeleton } from "./MediaSkeleton";

interface MediaEmbedProps {
  type: "video" | "image";
  mediaId: string;
  caption?: string;
}

export function MediaEmbed({ type, mediaId, caption }: MediaEmbedProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "200px 0px" });
  const [loaded, setLoaded] = useState(false);

  /* ── Image: Google Drive thumbnail ── */
  const driveThumbnailUrl = `https://drive.google.com/thumbnail?id=${mediaId}&sz=w1200`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="rounded-md overflow-hidden shadow-clay-md dark:shadow-clay-md-dark bg-surface-light dark:bg-surface-dark"
    >
      {/* Skeleton placeholder — only before scroll into view */}
      {!loaded && !inView && <MediaSkeleton type={type} />}

      {/* ── Video: YouTube iframe embed ── */}
      {type === "video" && inView && (
        <div className="relative w-full aspect-video bg-bg-light dark:bg-bg-dark">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${mediaId}`}
            title={caption ?? "Video YouTube"}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            className="absolute inset-0 w-full h-full"
            onLoad={() => setLoaded(true)}
          />
        </div>
      )}

      {/* ── Image: Google Drive thumbnail ── */}
      {type === "image" && inView && (
        <div className="relative w-full aspect-[4/3] bg-bg-light dark:bg-bg-dark">
          <Image
            src={driveThumbnailUrl}
            alt={caption ?? "Foto dokumentasi"}
            fill
            className={`object-contain ${loaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setLoaded(true)}
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 672px"
            unoptimized
          />
        </div>
      )}

      {/* ── Caption footer ── */}
      {caption && (
        <div className="px-4 py-2.5 flex items-center gap-3 flex-wrap">
          <span className="text-xs text-text-muted dark:text-text-dark-muted font-mono">
            {caption}
          </span>
        </div>
      )}
    </motion.div>
  );
}

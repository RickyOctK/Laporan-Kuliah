"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MediaSkeleton } from "./MediaSkeleton";

interface MediaEmbedProps {
  type: "video" | "image";
  driveId: string;
  caption?: string;
}

export function MediaEmbed({ type, driveId, caption }: MediaEmbedProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "200px 0px" });
  const [loaded, setLoaded] = useState(false);

  const videoUrl = `https://drive.google.com/file/d/${driveId}/preview`;
  const imageUrl = `https://drive.google.com/uc?export=view&id=${driveId}`;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      className="rounded-md overflow-hidden shadow-clay-md dark:shadow-clay-md-dark bg-surface-light dark:bg-surface-dark"
    >
      {!loaded && <MediaSkeleton type={type} />}
      {type === "video" && inView ? (
        <iframe
          src={videoUrl}
          className={`w-full aspect-video border-0 ${loaded ? "block" : "hidden"}`}
          allow="autoplay"
          allowFullScreen
          onLoad={() => setLoaded(true)}
          title={caption ?? "Video"}
        />
      ) : null}
      {type === "image" && inView ? (
        <img
          src={imageUrl}
          alt={caption ?? "Foto dokumentasi"}
          className={`w-full h-auto object-cover ${loaded ? "block" : "hidden"}`}
          onLoad={() => setLoaded(true)}
          loading="lazy"
        />
      ) : null}
      {caption && (
        <p className="px-4 py-2 text-xs text-text-muted dark:text-text-dark-muted font-mono">
          {caption}
        </p>
      )}
    </motion.div>
  );
}

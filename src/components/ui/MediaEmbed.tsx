"use client";

import { useRef, useState } from "react";
import Image from "next/image";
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

  const thumbnailUrl = `https://drive.google.com/thumbnail?id=${driveId}&sz=w1200`;
  const driveViewUrl = `https://drive.google.com/file/d/${driveId}/view`;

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

      {/* ── Video: thumbnail → opens Google Drive in new tab ── */}
      {type === "video" && inView && (
        <a
          href={driveViewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative w-full aspect-video block group cursor-pointer bg-bg-light dark:bg-bg-dark"
          aria-label={caption ?? "Tonton video di Google Drive"}
        >
          <Image
            src={thumbnailUrl}
            alt={caption ?? "Thumbnail video"}
            fill
            className={`object-cover ${loaded ? "opacity-100" : "opacity-0"}`}
            onLoad={() => setLoaded(true)}
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 672px"
            unoptimized
          />
          {/* Play button overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/20 group-hover:bg-black/35 transition-colors">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-pk-red/90 flex items-center justify-center shadow-clay-red group-hover:scale-110 transition-transform">
              <svg
                className="w-6 h-6 md:w-7 md:h-7 text-white ml-1"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5.14v14l11-7-11-7z" />
              </svg>
            </div>
            <span className="text-white text-xs md:text-sm font-semibold bg-black/40 px-3 py-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
              Tonton di Google Drive
            </span>
          </div>
        </a>
      )}

      {/* ── Image ── */}
      {type === "image" && inView && (
        <div className="relative w-full aspect-[4/3] bg-bg-light dark:bg-bg-dark">
          <Image
            src={thumbnailUrl}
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
      {(caption || type === "video") && (
        <div className="px-4 py-2.5 flex items-center justify-between gap-3 flex-wrap">
          {caption && (
            <span className="text-xs text-text-muted dark:text-text-dark-muted font-mono">
              {caption}
            </span>
          )}
          {type === "video" && (
            <a
              href={driveViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-pk-red hover:underline shrink-0 ml-auto"
            >
              <svg
                className="w-3.5 h-3.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
              Tonton di Google Drive
            </a>
          )}
        </div>
      )}
    </motion.div>
  );
}

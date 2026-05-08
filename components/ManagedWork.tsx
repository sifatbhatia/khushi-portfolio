"use client";

import { motion } from "framer-motion";
import { ExternalLink, Play } from "lucide-react";

const driveId = "1Viti9MU8O3TtP6wNBUU0GK5HoRxehEqm";
const embedUrl = `https://drive.google.com/file/d/${driveId}/preview`;
const driveUrl = `https://drive.google.com/file/d/${driveId}/view?usp=drive_web`;

export function ManagedWork() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-secondary/40">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-3 block">
                Managed Work
              </span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display tracking-tight text-foreground">
                Campaign work with a <i className="italic">clear point of view</i>
              </h2>
            </div>
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-lg">
              A selected video reel highlighting Khushi’s managed work — bringing together campaign coordination, brand storytelling, social content, and polished delivery across channels.
            </p>
            <a
              href={driveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              Open video in Google Drive
              <ExternalLink className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-[2rem] bg-accent/10 blur-2xl" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-background shadow-[0_28px_90px_-28px_rgba(0,0,0,0.22)]">
              <div className="flex items-center justify-between border-b border-border/70 px-4 py-3 bg-background/90">
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/10 text-accent">
                    <Play className="h-3.5 w-3.5 fill-current" />
                  </span>
                  Selected reel
                </div>
                <span className="text-[11px] uppercase tracking-wider text-muted-foreground">
                  Google Drive
                </span>
              </div>
              <div className="relative aspect-video w-full bg-primary/5">
                <iframe
                  src={embedUrl}
                  title="Khushi Rastogi Managed Work video"
                  className="absolute inset-0 h-full w-full"
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                  loading="lazy"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

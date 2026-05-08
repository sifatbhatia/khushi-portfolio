"use client";

import { motion } from "framer-motion";

const fadeUp = (y: number, delay: number) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.6,
    delay,
    ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
  },
});

export function ServicesHero() {
  return (
    <section className="min-h-[60vh] flex items-center px-6 md:px-12 lg:px-20 py-20 bg-background">
      <div className="max-w-4xl mx-auto w-full text-center">
        <motion.span
          {...fadeUp(10, 0)}
          className="text-xs font-semibold uppercase tracking-wider text-accent mb-4 block"
        >
          Services
        </motion.span>
        <motion.h1
          {...fadeUp(16, 0.1)}
          className="text-4xl md:text-5xl lg:text-6xl font-display tracking-tight text-foreground leading-[1.05]"
        >
          Marketing that pays{" "}
          <i className="italic">itself off</i>
        </motion.h1>
        <motion.p
          {...fadeUp(16, 0.2)}
          className="mt-6 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          From one-off audits to full-service partnerships, I offer flexible
          engagement models that scale with your business. Every service is
          backed by data and designed for ROI.
        </motion.p>
      </div>
    </section>
  );
}
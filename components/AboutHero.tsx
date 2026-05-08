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

export function AboutHero() {
  return (
    <section className="min-h-[70vh] flex items-center px-6 md:px-12 lg:px-20 py-20 bg-background">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <motion.span
              {...fadeUp(10, 0)}
              className="text-xs font-semibold uppercase tracking-wider text-accent mb-4 block"
            >
              About Khushi
            </motion.span>
            <motion.h1
              {...fadeUp(16, 0.1)}
              className="text-4xl md:text-5xl lg:text-6xl font-display tracking-tight text-foreground leading-[1.05]"
            >
              Strategy-led marketing with an <i className="italic">editorial nerve</i>
            </motion.h1>
            <motion.p
              {...fadeUp(16, 0.2)}
              className="mt-6 text-base md:text-lg text-muted-foreground max-w-lg leading-relaxed"
            >
              Khushi is a Sydney-based marketing and communications creative with experience across B2B marketing, PR, editorial storytelling, digital campaigns, content production, and brand communication.
            </motion.p>
            <motion.p
              {...fadeUp(16, 0.3)}
              className="mt-4 text-base text-muted-foreground max-w-lg leading-relaxed"
            >
              Her work spans SaaS startups, agencies, media platforms, lifestyle brands, hospitality, prop-tech, aviation publishing, and branded content — connecting strategy, audience psychology, and storytelling into campaigns that feel clear, relevant, and visually alive.
            </motion.p>
          </div>

          <motion.div
            {...fadeUp(20, 0.2)}
            className="relative"
          >
            <div className="aspect-square rounded-3xl bg-secondary/30 overflow-hidden relative border border-border">
              <div className="absolute inset-0 flex items-center justify-center text-8xl md:text-9xl font-display italic text-accent/20">
                K
              </div>
              <div className="absolute top-6 right-6 rounded-full border border-border bg-background/80 px-4 py-2 text-xs text-muted-foreground backdrop-blur-sm">
                Sydney · Marketing + Comms
              </div>
              <div className="absolute bottom-6 left-6 right-6 bg-background/85 backdrop-blur-sm rounded-2xl p-5 border border-border/50">
                <p className="text-xs text-muted-foreground mb-3">
                  Experience across
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    "B2B marketing",
                    "PR campaigns",
                    "Editorial content",
                    "Influencer outreach",
                    "EDM strategy",
                    "Social media",
                  ].map((item) => (
                    <div key={item} className="rounded-xl bg-secondary/60 px-3 py-2 text-xs text-foreground">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

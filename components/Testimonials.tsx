"use client";

import { motion } from "framer-motion";

const signals = [
  {
    metric: "100K+",
    label: "Kickin’Inn Instagram audience",
    description:
      "Social and campaign support across Instagram, TikTok, Facebook, creator outreach, CSR-led initiatives, and culture-led LinkedIn storytelling.",
  },
  {
    metric: "20K+",
    label: "Managed App Instagram reach",
    description:
      "B2B prop-tech work across EDM campaigns, executive thought leadership, video production, customer testimonials, and conference assets.",
  },
  {
    metric: "80+",
    label: "Integrated branded campaigns",
    description:
      "Editorial and branded content for iDiva and MensXP, including campaigns for Cadbury, Meta, Reckitt Benckiser, Skechers, and more.",
  },
];

export function Testimonials() {
  return (
    <section className="py-20 md:py-32 px-5 sm:px-6 md:px-12 lg:px-20 bg-secondary/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-3 block">
            Proof of range
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display tracking-tight text-foreground leading-[1.05]">
            From hospitality reels to <i className="italic">B2B thought leadership</i>
          </h2>
          <p className="mt-4 text-sm md:text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            The work moves between social, PR, EDM, editorial, LinkedIn, influencer campaigns, and digital publishing — without flattening every brand into the same voice.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {signals.map((signal, i) => (
            <motion.article
              key={signal.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
              }}
              className="bg-background border border-border rounded-2xl p-5 md:p-6"
            >
              <p className="text-4xl md:text-5xl font-display text-foreground leading-none">
                {signal.metric}
              </p>
              <p className="mt-3 text-sm font-semibold text-foreground">
                {signal.label}
              </p>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {signal.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

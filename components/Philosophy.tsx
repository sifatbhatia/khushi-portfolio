"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

const principles = [
  {
    title: "Strategy first, tactics second",
    description:
      "Every campaign starts with a clear goal and a logical path to reach it. I don't run ads because it's trendy—I run them because the data says they work.",
  },
  {
    title: "Measure everything",
    description:
      "If it can't be tracked, it shouldn't be done. I build attribution into every campaign from day one so we always know what's generating revenue.",
  },
  {
    title: "Long-term thinking",
    description:
      "Sustainable growth beats viral spikes. I build marketing engines that compound over time—SEO assets, brand equity, loyal audiences.",
  },
  {
    title: "Radical transparency",
    description:
      "No hidden fees. No creative math. Monthly reports that actually explain what happened and what we're doing about it.",
  },
];

export function Philosophy() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-3 block">
            Philosophy
          </span>
          <h2 className="text-3xl md:text-4xl font-display tracking-tight text-foreground">
            How I <i className="italic">work</i>
          </h2>
        </motion.div>

        <div className="space-y-6">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
              }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0 mt-1">
                <CheckCircle2 className="h-5 w-5 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-1">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {p.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
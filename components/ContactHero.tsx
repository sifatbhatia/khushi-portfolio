"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Clock } from "lucide-react";

const fadeUp = (y: number, delay: number) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.6,
    delay,
    ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
  },
});

const info = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@khushi.digital",
    href: "mailto:hello@khushi.digital",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Los Angeles, CA",
    href: null,
  },
  {
    icon: Clock,
    label: "Response time",
    value: "Within 24 hours",
    href: null,
  },
];

export function ContactHero() {
  return (
    <section className="min-h-[60vh] flex items-center px-6 md:px-12 lg:px-20 py-20 bg-background">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <motion.span
              {...fadeUp(10, 0)}
              className="text-xs font-semibold uppercase tracking-wider text-accent mb-4 block"
            >
              Contact
            </motion.span>
            <motion.h1
              {...fadeUp(16, 0.1)}
              className="text-4xl md:text-5xl lg:text-6xl font-display tracking-tight text-foreground leading-[1.05]"
            >
              Let&apos;s talk about your <i className="italic">growth</i>
            </motion.h1>
            <motion.p
              {...fadeUp(16, 0.2)}
              className="mt-6 text-base md:text-lg text-muted-foreground max-w-md leading-relaxed"
            >
              Whether you&apos;re looking for a one-time audit or a full marketing
              partnership, I&apos;d love to hear about your business. Fill out the
              form and I&apos;ll get back to you within 24 hours.
            </motion.p>

            <motion.div
              {...fadeUp(16, 0.3)}
              className="mt-8 space-y-4"
            >
              {info.map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-accent/10 text-accent flex items-center justify-center">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                      {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-sm font-medium text-foreground hover:text-accent transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-sm font-medium text-foreground">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import Link from "next/link";

const tiers = [
  {
    name: "Audit",
    price: "$1,500",
    period: "one-time",
    description:
      "A deep-dive analysis of your current marketing—what's working, what's not, and a roadmap to fix it.",
    features: [
      "Full SEO audit",
      "Paid ads review & optimization plan",
      "Content gap analysis",
      "Competitor landscape review",
      "30-day action roadmap",
      "90-minute strategy call",
    ],
    cta: "Get an audit",
    highlight: false,
  },
  {
    name: "Growth",
    price: "$4,500",
    period: "/month",
    description:
      "Full-service marketing for businesses ready to scale. I run everything—you focus on your product.",
    features: [
      "Everything in Audit",
      "Ongoing SEO & content creation",
      "Paid ads management (up to $30K/month spend)",
      "Social media strategy & execution",
      "Weekly reporting & bi-weekly calls",
      "Unlimited Slack support",
    ],
    cta: "Start growing",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description:
      "For brands that need dedicated strategy, larger ad budgets, or multi-channel execution.",
    features: [
      "Everything in Growth",
      "Dedicated strategist (me)",
      "Custom ad spend (no cap)",
      "Multi-location / multi-brand support",
      "Custom analytics & BI dashboards",
      "Quarterly board-ready reporting",
    ],
    cta: "Let's talk",
    highlight: false,
  },
];

export function PricingTiers() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-3 block">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-display tracking-tight text-foreground">
            Investment that makes <i className="italic">sense</i>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            No retainers locked in forever. No hidden fees. Month-to-month
            options available on Growth plans.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
              }}
              className={`relative rounded-2xl p-6 ${
                tier.highlight
                  ? "bg-foreground text-background border-2 border-foreground"
                  : "bg-background border border-border"
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-white text-[10px] font-semibold uppercase tracking-wider rounded-full px-3 py-1">
                  Most popular
                </div>
              )}
              <h3
                className={`text-lg font-semibold mb-1 ${
                  tier.highlight ? "" : "text-foreground"
                }`}
              >
                {tier.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-1">
                <span
                  className={`text-3xl font-bold font-display ${
                    tier.highlight ? "" : "text-foreground"
                  }`}
                >
                  {tier.price}
                </span>
                {tier.period && (
                  <span
                    className={`text-sm ${
                      tier.highlight
                        ? "text-background/70"
                        : "text-muted-foreground"
                    }`}
                  >
                    {tier.period}
                  </span>
                )}
              </div>
              <p
                className={`text-sm leading-relaxed mb-5 ${
                  tier.highlight ? "text-background/80" : "text-muted-foreground"
                }`}
              >
                {tier.description}
              </p>
              <ul className="space-y-2 mb-6">
                {tier.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-center gap-2 text-sm ${
                      tier.highlight ? "text-background/90" : "text-foreground"
                    }`}
                  >
                    <Check className="h-4 w-4 flex-shrink-0 text-accent" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={tier.highlight ? "default" : "outline"}
                className="w-full"
                size="sm"
                asChild
              >
                <Link href="/contact">{tier.cta}</Link>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
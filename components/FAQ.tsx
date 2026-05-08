"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How quickly will I see results?",
    a: "It depends on the channel. Paid ads can generate leads within the first week of a campaign launching. SEO and organic growth typically show meaningful results in 3–6 months as your site builds authority. I always set realistic timelines upfront—never promising instant wins that won't stick.",
  },
  {
    q: "Do you work with early-stage startups or only established brands?",
    a: "Both. I've worked with seed-stage companies building their first marketing foundation and Fortune 500 brands optimizing eight-figure ad budgets. The approach scales—my audit service is a great entry point for early-stage businesses.",
  },
  {
    q: "What industries do you specialize in?",
    a: "I've worked across B2B SaaS, e-commerce, health & wellness, professional services, and DTC brands. My process adapts to your market, but I lean toward businesses with clear customer acquisition costs and measurable sales cycles.",
  },
  {
    q: "How do you measure success?",
    a: "Every engagement starts with agreed-upon KPIs—CAC, ROAS, pipeline generated, organic sessions, whatever matters for your business model. I build reporting dashboards so we always have a live view of performance, not just a monthly PDF.",
  },
  {
    q: "Can I hire you for just one channel?",
    a: "Absolutely. If you need someone to run only your Google Ads or only your SEO, we can structure an engagement around that. That said, the best results come from channels working together—I always recommend at least one organic and one paid channel in the mix.",
  },
  {
    q: "What's your minimum commitment?",
    a: "Audit engagements are one-time. Ongoing partnerships are month-to-month after an initial 3-month commitment. I don't lock clients into annual contracts because I believe in earning the relationship every month.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-background">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-3 block">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-display tracking-tight text-foreground">
            Common <i className="italic">questions</i>
          </h2>
        </motion.div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-secondary/30 transition-colors"
              >
                <span className="font-medium text-foreground pr-4">
                  {faq.q}
                </span>
                {open === i ? (
                  <Minus className="h-4 w-4 text-accent flex-shrink-0" />
                ) : (
                  <Plus className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
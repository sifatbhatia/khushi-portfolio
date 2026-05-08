"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  MessageCircle,
  Search,
  Target,
  TrendingUp,
  Megaphone,
} from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

const services = [
  {
    icon: MessageCircle,
    title: "Social & Creator Campaigns",
    description:
      "Influencer outreach, UGC coordination, campaign briefs, and platform-native storytelling for hospitality, lifestyle, and consumer brands.",
    color: "bg-accent/10 text-accent",
    stat: "100K+",
    statLabel: "Kickin’Inn Instagram audience",
  },
  {
    icon: BarChart3,
    title: "B2B Content & EDM",
    description:
      "Monthly newsletters, launch emails, thought-leadership content, and digital assets shaped for prop-tech and professional audiences.",
    color: "bg-accent/10 text-accent",
    stat: "20K+",
    statLabel: "Managed App social reach",
  },
  {
    icon: Megaphone,
    title: "PR & Campaign Support",
    description:
      "Media monitoring, press checks, competitor tracking, influencer gifting, reporting systems, and stakeholder-ready campaign coordination.",
    color: "bg-accent/10 text-accent",
    stat: "EVH",
    statLabel: "luxury PR campaign experience",
  },
  {
    icon: Search,
    title: "Editorial Storytelling",
    description:
      "Research-led writing across aviation, travel, lifestyle, food, culture, and branded publishing — clear enough for readers, sharp enough for brands.",
    color: "bg-accent/10 text-accent",
    stat: "4K–19K",
    statLabel: "shares per branded article",
  },
  {
    icon: Target,
    title: "Integrated Brand Content",
    description:
      "Campaign ideation and branded stories that bring content, audience psychology, partnerships, and visual identity into one coherent system.",
    color: "bg-accent/10 text-accent",
    stat: "80+",
    statLabel: "integrated campaigns contributed to",
  },
  {
    icon: TrendingUp,
    title: "Audience Growth Strategy",
    description:
      "Social reporting, engagement monitoring, trend research, and campaign learnings translated into practical next steps.",
    color: "bg-accent/10 text-accent",
    stat: "+25%",
    statLabel: "reported traffic lift from content",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
};

export function ServicesOverview() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-3 block">
            What I Do
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display tracking-tight text-foreground">
            Strategy, storytelling,{" "}
            <i className="italic">channel fluency</i>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Khushi’s work sits between marketing strategy and cultural storytelling — built for brands that need content to move across platforms without losing its point of view.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((svc) => (
            <motion.div
              key={svc.title}
              variants={itemVariants}
              className="group relative bg-background border border-border rounded-2xl p-6 hover:shadow-[0_20px_60px_-12px_rgba(0,0,0,0.08)] transition-shadow duration-300"
            >
              <div
                className={`w-10 h-10 rounded-xl ${svc.color} flex items-center justify-center mb-4`}
              >
                <svc.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground mb-2 font-body">
                {svc.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {svc.description}
              </p>
              <div className="pt-4 border-t border-border flex items-center justify-between">
                <span className="text-2xl font-bold text-foreground font-display">
                  {svc.stat}
                </span>
                <span className="text-xs text-muted-foreground text-right max-w-[120px]">
                  {svc.statLabel}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="/services">View all services →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
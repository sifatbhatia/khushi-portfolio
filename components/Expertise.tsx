"use client";

import { motion } from "framer-motion";
import { Target, Layers, BarChart2, Megaphone } from "lucide-react";

const expertise = [
  {
    icon: Target,
    title: "Integrated Campaign Strategy",
    skills: ["Audience Psychology", "Campaign Planning", "Brand Positioning", "Partnerships", "CSR"],
    description:
      "Connecting the brief, the audience, the channel, and the cultural moment into a campaign that feels intentional.",
  },
  {
    icon: Megaphone,
    title: "PR & Influencer Operations",
    skills: ["Influencer Outreach", "Media Monitoring", "Gifting", "Press Checks", "Reporting"],
    description:
      "Hands-on campaign support across luxury, lifestyle, hospitality, and creator-led activations.",
  },
  {
    icon: Layers,
    title: "Editorial & Branded Content",
    skills: ["Feature Writing", "Interview-led Stories", "EDM", "Newsletters", "Digital Publishing"],
    description:
      "Storytelling that understands both the reader and the brand — useful, sharp, and platform-aware.",
  },
  {
    icon: BarChart2,
    title: "Social & Digital Growth",
    skills: ["Instagram", "TikTok", "LinkedIn", "Content Calendars", "Engagement Monitoring"],
    description:
      "Building digital presence with consistent narrative, useful reporting, and content that belongs on the platform.",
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

function Search(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function Expertise() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-3 block">
            Expertise
          </span>
          <h2 className="text-3xl md:text-4xl font-display tracking-tight text-foreground">
            The marketing <i className="italic">range</i>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {expertise.map((exp) => (
            <motion.div
              key={exp.title}
              variants={itemVariants}
              className="bg-background border border-border rounded-2xl p-6"
            >
              <div className="w-10 h-10 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                <exp.icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-foreground text-lg mb-2">
                {exp.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] bg-secondary rounded-full px-2.5 py-1 text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
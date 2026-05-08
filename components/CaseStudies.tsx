"use client";

import { motion } from "framer-motion";
import { ExternalLink, FileText } from "lucide-react";

const cases = [
  {
    client: "Kickin’Inn",
    industry: "Hospitality · Social · Influencer Marketing",
    challenge:
      "Support a fast-growing national hospitality brand across social storytelling, influencer activations, CSR partnerships, and franchise-facing LinkedIn content.",
    solution:
      "Managed social presence across Instagram, TikTok, and Facebook; supported creator outreach and campaign coordination for activations including Fly to Fiji; contributed to CSR-led storytelling and employer-brand content.",
    results: [
      { label: "Instagram community", change: "100K+" },
      { label: "Campaign focus", change: "UGC + creators" },
      { label: "Brand layer", change: "Culture-led" },
    ],
    tags: ["Social Media", "Influencer Outreach", "Campaign Coordination", "CSR"],
    links: [
      { label: "Instagram", href: "https://www.instagram.com/kickininn/" },
    ],
  },
  {
    client: "Managed App",
    industry: "PropTech · B2B · EDM",
    challenge:
      "Strengthen digital presence in the real-estate/prop-tech space through more consistent social, EDM, executive thought leadership, and branded assets.",
    solution:
      "Worked across social strategy, monthly EDM campaigns, executive scripts, testimonial production, conference assets, and landing page/branding collateral.",
    results: [
      { label: "Instagram reach", change: "20K+ views" },
      { label: "LinkedIn engagement", change: "Hundreds" },
      { label: "EDM performance", change: "Above avg." },
    ],
    tags: ["B2B Marketing", "EDM", "Thought Leadership", "Video"],
    links: [
      { label: "Website", href: "https://managedapp.com.au/" },
      { label: "Training EDM", href: "/work/training-edm.html" },
      { label: "Community Invite", href: "/work/community-invite.html" },
      { label: "October Newsletter", href: "/work/october-newsletter.html" },
    ],
  },
  {
    client: "Mensa Brands · iDiva / MensXP",
    industry: "Editorial · Branded Content · Partnerships",
    challenge:
      "Create culturally relevant branded stories for high-volume digital campaigns across lifestyle, entertainment, and consumer brands.",
    solution:
      "Wrote interview-led features, creative articles, and integrated branded campaigns for platforms including iDiva and MensXP, supporting major brands like Cadbury, Meta, Reckitt Benckiser, and Skechers.",
    results: [
      { label: "Campaigns", change: "80+" },
      { label: "Shares/article", change: "4K–19K" },
      { label: "Traffic lift", change: "+25%" },
    ],
    tags: ["Branded Content", "Editorial", "Campaign Ideation", "Partnerships"],
    links: [
      { label: "iDiva Author", href: "https://www.idiva.com/author/khushi-rastogi/3085" },
      { label: "MensXP Author", href: "https://www.mensxp.com/author/773-khushi-rastogi.html" },
    ],
  },
  {
    client: "EVH Agency",
    industry: "PR · Influencer · Luxury & Lifestyle",
    challenge:
      "Support multiple PR campaigns across influencer gifting, media monitoring, competitor tracking, and internal reporting systems.",
    solution:
      "Conducted daily press checks, coordinated influencer outreach during Christmas campaigns, tracked media placements, and supported activations for Penhaligon’s and Aesop.",
    results: [
      { label: "Campaign ops", change: "Multi-brand" },
      { label: "Support area", change: "PR + creator" },
      { label: "Workflow", change: "Reporting" },
    ],
    tags: ["PR", "Media Monitoring", "Influencer Gifting", "Reporting"],
    links: [],
  },
  {
    client: "Travel Radar",
    industry: "Aviation · Editorial · Digital Publishing",
    challenge:
      "Translate aviation and travel industry updates into accessible editorial content for a fast-moving digital audience.",
    solution:
      "Researched and wrote aviation news and travel industry stories, strengthening editorial writing, research, and audience-focused communication.",
    results: [
      { label: "Vertical", change: "Aviation" },
      { label: "Output", change: "Editorial" },
      { label: "Skill", change: "Research" },
    ],
    tags: ["Editorial", "Research", "Travel", "Publishing"],
    links: [
      { label: "Author Page", href: "https://travelradar.aero/author/khushi-rastogi/" },
    ],
  },
];

export function CaseStudies() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-3 block">
            Real Work
          </span>
          <h2 className="text-3xl md:text-4xl font-display tracking-tight text-foreground">
            Campaigns, content, and <i className="italic">communication systems</i>
          </h2>
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground leading-relaxed">
            Khushi’s experience spans hospitality, prop-tech, PR, lifestyle media, aviation publishing, and branded editorial — the connective tissue is strategic storytelling that moves across channels without losing the audience.
          </p>
        </motion.div>

        <div className="space-y-8">
          {cases.map((c, i) => (
            <motion.div
              key={c.client}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.06,
                ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
              }}
              className="grid grid-cols-1 lg:grid-cols-5 gap-8 p-8 bg-secondary/30 rounded-3xl"
            >
              <div className="lg:col-span-3 space-y-4">
                <div>
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    {c.industry}
                  </span>
                  <h3 className="text-xl font-semibold text-foreground mt-1">
                    {c.client}
                  </h3>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    Brief
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {c.challenge}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                    Contribution
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {c.solution}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2 pt-2">
                  {c.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] bg-accent/10 text-accent rounded-full px-2.5 py-1 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {c.links.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2">
                    {c.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                        className="inline-flex items-center gap-1 text-xs text-foreground hover:text-accent transition-colors"
                      >
                        {link.href.endsWith(".html") ? <FileText className="h-3 w-3" /> : <ExternalLink className="h-3 w-3" />}
                        {link.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>

              <div className="lg:col-span-2 flex flex-col justify-center">
                <div className="space-y-3">
                  {c.results.map((r) => (
                    <div
                      key={r.label}
                      className="flex items-center justify-between bg-background rounded-xl p-4 border border-border/50"
                    >
                      <span className="text-xs text-muted-foreground">
                        {r.label}
                      </span>
                      <span className="text-sm font-bold text-success font-display">
                        {r.change}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

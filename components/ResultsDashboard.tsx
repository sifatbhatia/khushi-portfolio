"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, DollarSign, Eye } from "lucide-react";

const stats = [
  {
    icon: DollarSign,
    label: "Revenue Generated",
    value: "$3.2M",
    subtext: "+18% from last quarter",
    positive: true,
  },
  {
    icon: Users,
    label: "Leads Delivered",
    value: "12,840",
    subtext: "+24% from last quarter",
    positive: true,
  },
  {
    icon: Eye,
    label: "Impressions Served",
    value: "48.2M",
    subtext: "+31% from last quarter",
    positive: true,
  },
  {
    icon: TrendingUp,
    label: "Avg. ROAS",
    value: "4.8x",
    subtext: "+0.6x from last quarter",
    positive: true,
  },
];

export function ResultsDashboard() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-secondary/50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-3 block">
            Live Dashboard
          </span>
          <h2 className="text-3xl md:text-4xl font-display tracking-tight text-foreground">
            What success <i className="italic">looks like</i>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            Real-time performance metrics from active campaigns. This is what
            I deliver to every client—every dollar tracked, every result
            reported.
          </p>
        </motion.div>

        {/* Top Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
              }}
              className="bg-background border border-border rounded-2xl p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
                  <stat.icon className="h-3.5 w-3.5" />
                </div>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                  {stat.label}
                </span>
              </div>
              <p className="text-2xl font-bold text-foreground font-display tabular-nums">
                {stat.value}
              </p>
              <p className="text-[10px] text-success mt-1">{stat.subtext}</p>
            </motion.div>
          ))}
        </div>

        {/* Main Dashboard Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
          className="rounded-2xl overflow-hidden p-4"
          style={{
            background: "rgba(255, 255, 255, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.8)",
            boxShadow: "var(--shadow-dashboard)",
          }}
        >
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Channels Breakdown */}
            <div className="flex-1 basis-0 bg-background rounded-xl p-4 border border-border/50">
              <div className="flex items-center justify-between mb-4">
                <p className="font-semibold text-foreground text-xs">Channel Performance</p>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                  Last 30 Days
                </div>
              </div>
              <div className="space-y-3">
                {[
                  { label: "Google Ads", spend: "$48,200", revenue: "$312,400", roas: "6.5x", pct: 92 },
                  { label: "Meta Ads", spend: "$22,800", revenue: "$104,800", roas: "4.6x", pct: 58 },
                  { label: "SEO / Organic", spend: "$8,500", revenue: "$89,200", roas: "10.5x", pct: 100 },
                  { label: "LinkedIn Ads", spend: "$12,400", revenue: "$44,600", roas: "3.6x", pct: 44 },
                ].map((ch) => (
                  <div key={ch.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium text-foreground">{ch.label}</span>
                      <span className="text-muted-foreground">
                        {ch.spend} → {ch.revenue}
                      </span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full transition-all"
                        style={{ width: `${ch.pct}%` }}
                      />
                    </div>
                    <div className="text-[10px] text-success font-medium text-right">
                      {ch.roas}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Campaign Results */}
            <div className="flex-1 basis-0 bg-background rounded-xl p-4 border border-border/50">
              <div className="flex items-center justify-between mb-4">
                <p className="font-semibold text-foreground text-xs">Recent Campaigns</p>
                <div className="flex items-center gap-1">
                  <svg className="h-3 w-3 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" />
                  </svg>
                </div>
              </div>
              <div className="text-[10px]">
                <div className="grid grid-cols-4 pb-2 border-b border-border text-muted-foreground font-semibold">
                  <span>Campaign</span>
                  <span>Spend</span>
                  <span>Revenue</span>
                  <span>ROAS</span>
                </div>
                {[
                  { name: "Q1 Brand Search", spend: "$18,400", rev: "$122,800", roas: "6.7x", status: "Active" },
                  { name: "Retargeting - Site", spend: "$8,200", rev: "$54,600", roas: "6.7x", status: "Active" },
                  { name: "Spring Promo - IG", spend: "$14,800", rev: "$62,200", roas: "4.2x", status: "Active" },
                  { name: "Competitor Conquest", spend: "$6,800", rev: "$38,400", roas: "5.6x", status: "Paused" },
                ].map((cmp, i) => (
                  <div
                    key={cmp.name}
                    className="grid grid-cols-4 py-2 border-b border-border/50 last:border-0 items-center"
                  >
                    <span className="text-foreground font-medium">{cmp.name}</span>
                    <span className="text-muted-foreground tabular-nums">{cmp.spend}</span>
                    <span className="text-foreground tabular-nums">{cmp.rev}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-success font-medium tabular-nums">{cmp.roas}</span>
                      <span className={`text-[9px] rounded-full px-1.5 py-0.5 ${
                        cmp.status === "Active"
                          ? "bg-success/10 text-success"
                          : "bg-warning/10 text-warning"
                      }`}>
                        {cmp.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="mt-4 bg-background rounded-xl p-4 border border-border/50">
            <div className="flex items-center justify-between mb-4">
              <p className="font-semibold text-foreground text-xs">Revenue Trend</p>
              <span className="text-[10px] text-muted-foreground">Oct 2024 — Apr 2025</span>
            </div>
            <div className="h-32">
              <svg viewBox="0 0 400 80" className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="dashboardGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(239, 84%, 67%)" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="hsl(239, 84%, 67%)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0,70 C20,65 35,60 55,55 C75,50 85,58 110,48 C135,38 145,42 170,35 C195,28 210,18 235,22 C260,26 275,15 300,12 C325,9 340,20 365,15 C380,12 390,8 400,5 L400,80 L0,80 Z"
                  fill="url(#dashboardGrad)"
                />
                <path
                  d="M0,70 C20,65 35,60 55,55 C75,50 85,58 110,48 C135,38 145,42 170,35 C195,28 210,18 235,22 C260,26 275,15 300,12 C325,9 340,20 365,15 C380,12 390,8 400,5"
                  fill="none"
                  stroke="hsl(239, 84%, 67%)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="flex justify-between text-[9px] text-muted-foreground mt-2 px-1">
              <span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
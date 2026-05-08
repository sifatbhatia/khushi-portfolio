"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import Link from "next/link";

const fadeUp = (y: number, delay: number) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.6,
    delay,
    ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
  },
});

export function Hero() {
  return (
    <section className="relative min-h-[calc(100svh-73px)] md:h-[calc(100vh-73px)] flex flex-col bg-background overflow-hidden">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
        poster="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100%25' height='100%25'%3E%3Crect fill='%23f8f8fa' width='100%25' height='100%25'/%3E%3C/svg%3E"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260319_015952_e1deeb12-8fb7-4071-a42a-60779fc64ab6.mp4"
          type="video/mp4"
        />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-background/50 z-[1]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center w-full flex-1 justify-start md:justify-center px-5 sm:px-6 pt-10 sm:pt-12 md:pt-0 pb-6">
        {/* Badge */}
        <motion.div
          {...fadeUp(10, 0)}
          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/90 px-3.5 sm:px-4 py-1.5 text-xs sm:text-sm text-muted-foreground font-body mb-5 sm:mb-6 text-center"
        >
          Sydney-based marketing & communications
        </motion.div>

        {/* Headline */}
        <motion.h1
          {...fadeUp(16, 0.1)}
          className="text-center font-display text-4xl sm:text-5xl md:text-6xl lg:text-[5rem] leading-[0.92] tracking-tight text-foreground max-w-[720px]"
        >
          Strategy-led marketing with an{" "}
          <i className="font-display italic">editorial nerve</i>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          {...fadeUp(16, 0.2)}
          className="mt-4 text-center text-sm sm:text-base md:text-lg text-muted-foreground max-w-[680px] leading-relaxed font-body"
        >
          Khushi is a Sydney-based marketing and communications creative working across B2B, PR, editorial storytelling, EDM, social media, influencer campaigns, hospitality, prop-tech, lifestyle, and digital publishing.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          {...fadeUp(16, 0.3)}
          className="mt-5 flex flex-col sm:flex-row items-center gap-3"
        >
          <Button variant="accent" size="xl" asChild>
            <Link href="/portfolio">View selected work</Link>
          </Button>
          <button
            className="hidden sm:flex h-11 w-11 rounded-full border-0 bg-background shadow-[0_2px_12px_rgba(0,0,0,0.08)] hover:bg-background/80 items-center justify-center transition-colors"
            aria-label="Watch intro"
          >
            <Play className="h-4 w-4 fill-foreground text-foreground" />
          </button>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          {...fadeUp(30, 0.5)}
          className="mt-6 sm:mt-8 w-full max-w-5xl"
        >
          <div className="sm:hidden">
            <MobileProofCard />
          </div>
          <div className="hidden sm:block">
            <DashboardPreview />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function MobileProofCard() {
  return (
    <div
      className="rounded-2xl p-4 text-left select-none pointer-events-none"
      style={{
        background: "rgba(255, 255, 255, 0.72)",
        border: "1px solid rgba(255, 255, 255, 0.75)",
        boxShadow: "var(--shadow-dashboard)",
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground font-semibold">Portfolio signal</p>
          <p className="mt-1 text-2xl font-display text-foreground">80+ campaigns</p>
        </div>
        <div className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">Sydney</div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
        {[
          ["Kickin’Inn", "100K+ social audience"],
          ["Managed App", "20K+ reach"],
          ["Mensa", "4K–19K shares"],
          ["EVH", "PR + influencer ops"],
        ].map(([brand, proof]) => (
          <div key={brand} className="rounded-xl border border-border/70 bg-background/80 p-3">
            <p className="font-semibold text-foreground">{brand}</p>
            <p className="mt-1 text-muted-foreground leading-tight">{proof}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DashboardPreview() {
  return (
    <div
      className="rounded-2xl overflow-hidden p-3 md:p-4 select-none pointer-events-none text-[11px]"
      style={{
        background: "rgba(255, 255, 255, 0.4)",
        border: "1px solid rgba(255, 255, 255, 0.5)",
        boxShadow: "var(--shadow-dashboard)",
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center gap-3 mb-3">
        <div className="flex items-center gap-1.5">
          <div className="w-5 h-5 rounded bg-accent flex items-center justify-center text-[9px] text-white font-bold">
            K
          </div>
          <span className="font-semibold text-foreground text-xs">Khushi</span>
          <svg className="h-3 w-3 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
        <div className="hidden md:flex flex-1 items-center gap-1.5 bg-background/60 rounded-md px-2 py-1 border border-border/50 ml-4">
          <svg className="h-3 w-3 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
          </svg>
          <span className="text-muted-foreground text-[10px]">Search...</span>
          <span className="ml-auto text-[9px] text-muted-foreground border border-border rounded px-1">⌘K</span>
        </div>
        <button className="ml-auto md:ml-0 text-[10px] font-medium bg-accent text-white rounded-full px-2.5 py-1">
          Launch Campaign
        </button>
        <svg className="h-3.5 w-3.5 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
        <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-[9px] text-white font-semibold">
          JB
        </div>
      </div>

      <div className="flex gap-3">
        {/* Sidebar */}
        <div className="hidden lg:block w-32 flex-shrink-0 space-y-0.5">
          <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-md bg-accent/10 text-accent font-medium text-[10px]">
            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            </svg>
            Home
          </div>
          {[
            { label: "Tasks", badge: "10" },
            { label: "Transactions" },
            { label: "Payments", chevron: true },
            { label: "Cards" },
            { label: "Capital" },
            { label: "Accounts", chevron: true },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between px-2 py-1.5 rounded-md text-muted-foreground hover:bg-secondary/50 text-[10px]"
            >
              <span>{item.label}</span>
              {item.badge && (
                <span className="bg-accent text-white text-[8px] rounded-full px-1.5 py-0.5 font-medium">
                  {item.badge}
                </span>
              )}
              {item.chevron && (
                <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              )}
            </div>
          ))}
          <div className="text-[9px] text-muted-foreground uppercase tracking-wider font-semibold px-2 pt-2 pb-1">
            Workflows
          </div>
          {["Track routes", "Payments", "Notifications", "Settings"].map(
            (item) => (
              <div
                key={item}
                className="px-2 py-1.5 text-muted-foreground text-[10px] rounded-md hover:bg-secondary/50"
              >
                {item}
              </div>
            )
          )}
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-secondary/30 rounded-xl p-3 space-y-3">
          <p className="text-sm font-semibold text-foreground">Welcome, Jane</p>

          <div className="hidden md:flex items-center gap-1.5 flex-wrap">
            {[
              { label: "Send", primary: true },
              { label: "Request" },
              { label: "Transfer" },
              { label: "Deposit" },
              { label: "Pay Bill" },
              { label: "Create Invoice" },
            ].map((btn) => (
              <span
                key={btn.label}
                className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${
                  btn.primary
                    ? "bg-accent text-white"
                    : "bg-background border border-border text-muted-foreground"
                }`}
              >
                {btn.label}
              </span>
            ))}
            <span className="text-[10px] text-muted-foreground ml-1">
              + Customize
            </span>
          </div>

          {/* Balance Card & Accounts Card */}
          <div className="flex flex-col md:flex-row gap-3">
            {/* Balance Card */}
            <div className="flex-1 basis-0 bg-background rounded-xl p-3 border border-border/50 space-y-2">
              <div className="flex items-center gap-1 text-muted-foreground text-[10px]">
                <svg className="h-3 w-3 text-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
                </svg>
Campaign Impact
              </div>
              <div>
                <span className="text-lg font-bold text-foreground">80+</span>
                <span className="text-xs text-muted-foreground"> campaigns</span>
              </div>
              <div className="flex items-center gap-3 text-[10px]">
                <span className="text-muted-foreground">Across media</span>
                <span className="text-success font-medium">4K–19K shares</span>
                <span className="text-success font-medium">+25% traffic</span>
              </div>
              {/* SVG Area Chart */}
              <div className="h-16">
                <svg viewBox="0 0 200 40" className="w-full h-full" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="hsl(239, 84%, 67%)" stopOpacity="0.15" />
                      <stop offset="100%" stopColor="hsl(239, 84%, 67%)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M0,30 C15,28 25,35 40,22 C55,9 65,18 80,15 C95,12 105,25 120,18 C135,11 145,8 160,12 C175,16 185,5 200,8 L200,40 L0,40 Z"
                    fill="url(#areaGrad)"
                  />
                  <path
                    d="M0,30 C15,28 25,35 40,22 C55,9 65,18 80,15 C95,12 105,25 120,18 C135,11 145,8 160,12 C175,16 185,5 200,8"
                    fill="none"
                    stroke="hsl(239, 84%, 67%)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>

            {/* Accounts Card */}
            <div className="flex-1 basis-0 bg-background rounded-xl p-3 border border-border/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-foreground text-[11px]">Accounts</span>
                <div className="flex items-center gap-1">
                  <svg className="h-3 w-3 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 8v8" /><path d="M8 12h8" /></svg>
                  <svg className="h-3 w-3 text-muted-foreground" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /><circle cx="5" cy="12" r="1" /></svg>
                </div>
              </div>
              {[
                { label: "Editorial", amount: "80+ campaigns" },
                { label: "Social", amount: "100K+ audience" },
                { label: "B2B", amount: "20K+ reach" },
              ].map((acct) => (
                <div
                  key={acct.label}
                  className="flex items-center justify-between py-2 text-xs"
                >
                  <span className="text-muted-foreground">{acct.label}</span>
                  <span className="font-medium text-foreground tabular-nums">
                    {acct.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Transactions Table */}
          <div className="bg-background rounded-xl p-3 border border-border/50">
            <p className="font-semibold text-foreground text-[11px] mb-2">Recent Work</p>
            <div className="text-[10px]">
              <div className="grid grid-cols-4 pb-1.5 border-b border-border text-muted-foreground">
                <span>Brand</span>
                <span>Work</span>
                <span>Channel</span>
                <span>Status</span>
              </div>
              {[
                {
                  date: "Kickin’Inn",
                  desc: "Fly to Fiji",
                  amount: "Influencer",
                  status: "Live",
                  statusColor: "text-warning",
                },
                {
                  date: "Managed App",
                  desc: "Monthly EDM",
                  amount: "B2B",
                  status: "Shipped",
                  statusColor: "text-success",
                },
                {
                  date: "iDiva",
                  desc: "Branded Stories",
                  amount: "Editorial",
                  status: "Published",
                  statusColor: "text-muted-foreground",
                },
                {
                  date: "EVH",
                  desc: "PR Support",
                  amount: "Luxury",
                  status: "Delivered",
                  statusColor: "text-muted-foreground",
                },
              ].map((txn, i) => (
                <div
                  key={i}
                  className="grid grid-cols-4 py-1.5 border-b border-border/50 last:border-0"
                >
                  <span className="text-muted-foreground">{txn.date}</span>
                  <span className="text-foreground">{txn.desc}</span>
                  <span
                    className={
                      txn.amount.startsWith("+")
                        ? "text-success font-medium"
                        : "text-foreground font-medium"
                    }
                  >
                    {txn.amount}
                  </span>
                  <span className={txn.statusColor}>{txn.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
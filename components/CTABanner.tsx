"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import Link from "next/link";

export function CTABanner() {
  return (
    <section className="py-20 md:py-32 px-5 sm:px-6 md:px-12 lg:px-20 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
        className="max-w-3xl mx-auto text-center"
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-accent mb-4 block">
          Portfolio pack
        </span>
        <h2 className="text-3xl md:text-5xl font-display tracking-tight text-foreground leading-[1.05]">
          Campaigns, copy, EDMs, and <i className="italic">brand communication</i>
        </h2>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto leading-relaxed text-sm md:text-base">
          Explore Khushi’s real work samples, including Managed App EDMs, branded editorial links, social campaign experience, and the original portfolio document.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button variant="accent" size="xl" asChild className="w-full sm:w-auto max-w-full px-4 sm:px-6 whitespace-normal text-center">
            <Link href="/portfolio">
              See selected work <ArrowRight className="h-4 w-4 ml-1" />
            </Link>
          </Button>
          <Button variant="outline" size="xl" asChild className="w-full sm:w-auto max-w-full px-4 sm:px-6 whitespace-normal text-center">
            <a href="/work/khushi-portfolio.docx">
              <FileText className="h-4 w-4" /> Download portfolio
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  );
}

"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] }}
      className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-6 md:px-12 lg:px-20 py-5 font-body bg-background/[0.94] backdrop-blur-[10px] border-b border-border/40 shadow-[0_8px_30px_rgba(20,24,28,0.035)]"
    >
      <Link href="/" className="flex items-center gap-2 group">
        <span className="text-xl font-semibold tracking-tight text-foreground">
          ✦ Khushi
        </span>
      </Link>

      <div className="hidden md:flex items-center gap-8">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "text-sm transition-colors duration-200",
              pathname === link.href
                ? "text-foreground font-medium"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <div className="hidden md:flex items-center gap-3">
        <Button variant="accent" size="sm" asChild>
          <Link href="/contact">Let&apos;s Talk</Link>
        </Button>
      </div>

      <button
        className="md:hidden p-2 text-foreground"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute top-full left-0 right-0 bg-background border-b border-border md:hidden flex flex-col gap-2 px-6 py-4"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "text-sm py-2 transition-colors",
                pathname === link.href
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button variant="accent" className="mt-2 w-full" asChild>
            <Link href="/contact" onClick={() => setOpen(false)}>
              Let&apos;s Talk
            </Link>
          </Button>
        </motion.div>
      )}
    </motion.nav>
  );
}
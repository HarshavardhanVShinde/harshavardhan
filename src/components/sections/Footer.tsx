"use client";

import ScrollReveal from "@/components/ui/ScrollReveal";
import { motion } from "framer-motion";
import { MoveUpRight, Heart } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/harshavardhan" },
  { label: "LinkedIn", href: "https://linkedin.com/in/harshavardhan" },
  { label: "Twitter", href: "https://x.com/harshavardhan" },
  { label: "Dribbble", href: "https://dribbble.com/harshavardhan" },
];

export default function Footer() {
  return (
    <footer className="relative bg-bg pt-20 pb-10 overflow-hidden border-t border-white/[0.03]">
      {/* Background gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(79,255,164,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-16 relative z-10">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
            
            {/* Brand & Catchphrase — Large area */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <a href="#hero" className="inline-flex items-center gap-2.5 group w-fit mb-6">
                  <span className="font-display font-bold text-lg text-text tracking-wide">
                    Harsha<span className="text-accent">.</span>
                  </span>
                </a>
                <h3 className="text-2xl md:text-4xl font-display font-bold text-text mb-4 leading-tight tracking-[-0.02em]">
                  Let&apos;s build something <br />
                  <span className="text-muted/60">extraordinary together.</span>
                </h3>
              </div>
            </div>

            {/* Links — Small area */}
            <div className="lg:col-span-3">
              <span className="text-[11px] font-mono text-muted/50 tracking-[0.2em] uppercase block mb-6">
                Navigation
              </span>
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-muted hover:text-accent hover:pl-2 transition-all duration-300 inline-block font-medium"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Socials — Small area */}
            <div className="lg:col-span-3">
              <span className="text-[11px] font-mono text-muted/50 tracking-[0.2em] uppercase block mb-6">
                Socials
              </span>
              <ul className="space-y-4">
                {socials.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-2 text-muted hover:text-text transition-colors duration-300 w-fit font-medium"
                    >
                      <span>{link.label}</span>
                      <MoveUpRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>

        {/* Divider */}
        <ScrollReveal delay={0.2} duration={0.8}>
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-border/50 to-transparent mb-8" />
        </ScrollReveal>

        {/* Bottom Bar */}
        <ScrollReveal delay={0.3}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-muted/60 text-xs font-mono" suppressHydrationWarning>
              © {new Date().getFullYear()} Harshavardhan Shinde. All rights reserved.
            </p>
            
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-surface/50 border border-white/[0.03] backdrop-blur-md">
              <span className="text-muted/40 text-[10px] font-mono uppercase tracking-widest">
                Built with 
              </span>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <Heart className="w-3 h-3 text-red-500 fill-red-500/20" />
              </motion.div>
              <span className="text-muted/40 text-[10px] font-mono uppercase tracking-widest">
                using Next.js
              </span>
            </div>
          </div>
        </ScrollReveal>

      </div>
    </footer>
  );
}

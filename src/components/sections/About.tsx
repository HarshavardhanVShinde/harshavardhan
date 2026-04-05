"use client";

import { motion } from "framer-motion";
import { techStack } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";
import TechIcon from "@/components/ui/TechIcon";
import { Code2, Rocket, Coffee } from "lucide-react";

const stats = [
  { value: "7+", label: "Live Projects Shipped", icon: Rocket },
  { value: "3", label: "Years Freelancing", icon: Code2 },
  { value: "∞", label: "Cups of Coffee", icon: Coffee },
];

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-[radial-gradient(ellipse,rgba(79,255,164,0.04)_0%,transparent_60%)]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[radial-gradient(ellipse,rgba(123,97,255,0.04)_0%,transparent_60%)]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Bio */}
          <div>
            <ScrollReveal>
              <span className="font-mono text-xs text-accent tracking-[0.2em] uppercase">
                // About Me
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <h2 className="font-display font-[800] text-3xl md:text-5xl mt-3 mb-8 leading-tight tracking-[-0.02em]">
                I don&apos;t just write code —
                <br />
                <span className="gradient-text">I ship products.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="space-y-5 text-muted text-[15px] leading-[1.8] max-w-prose">
                <p>
                  Over the past ~3 years, I&apos;ve worked with clients across
                  e-commerce, fitness, food, and enterprise to take ideas from a
                  Google Doc to a{" "}
                  <span className="text-text font-medium">
                    live product people actually use
                  </span>
                  .
                </p>
                <p>
                  I specialize in picking the{" "}
                  <span className="text-accent">right tool for the job</span>:
                  Rust + Tauri when startup time and binary size matter, Flutter
                  when one codebase needs to feel native on both iOS and
                  Android, Next.js when SEO and server performance are
                  non-negotiable.
                </p>
                <p>
                  I care about the boring stuff too —{" "}
                  <span className="text-text font-medium">
                    maintainable code
                  </span>
                  , sensible architecture, and{" "}
                  <span className="text-text font-medium">
                    shipping on time
                  </span>
                  .
                </p>
              </div>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal delay={0.35}>
              <div className="grid grid-cols-3 gap-4 mt-10">
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    className="glass-card p-5 text-center group"
                    whileHover={{ y: -4, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <stat.icon className="w-4 h-4 text-accent/40 mx-auto mb-3 group-hover:text-accent transition-colors duration-300" />
                    <div className="font-display font-[800] text-2xl md:text-3xl text-accent mb-1">
                      {stat.value}
                    </div>
                    <div className="font-mono text-[9px] text-muted tracking-[0.12em] uppercase leading-tight">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right: Tech Stack — Modern Grid with Real Icons */}
          <ScrollReveal direction="right" delay={0.2}>
            <div className="relative">
              <div className="mb-6">
                <span className="font-mono text-xs text-accent/50 tracking-[0.2em] uppercase">
                  Tech Arsenal
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {techStack.map((tech, i) => (
                  <motion.div
                    key={tech.name}
                    className="glass-card group p-4 flex flex-col items-center gap-3 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                    whileHover={{
                      y: -6,
                      scale: 1.05,
                      borderColor: `${tech.color}40`,
                    }}
                  >
                    {/* Real brand icon — no background */}
                    <motion.div
                      className="transition-all duration-300"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      style={{ color: tech.color }}
                    >
                      <TechIcon
                        icon={tech.icon}
                        size={28}
                        className="transition-all duration-300 opacity-70 group-hover:opacity-100"
                      />
                    </motion.div>
                    <span className="text-[11px] font-mono text-muted group-hover:text-text transition-colors duration-300">
                      {tech.name}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Decorative element */}
              <div className="mt-8 p-5 rounded-xl border border-dashed border-border/50 text-center">
                <p className="text-[12px] font-mono text-muted/50 leading-relaxed">
                  &ldquo;The best technology is the one that solves the
                  problem.&rdquo;
                  <br />
                  <span className="text-accent/40">
                    — My approach to every project
                  </span>
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

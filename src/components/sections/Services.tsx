"use client";

import { services } from "@/lib/data";
import { motion } from "framer-motion";
import TiltCard from "@/components/ui/TiltCard";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  Globe,
  Monitor,
  Smartphone,
  ShoppingBag,
  Layers,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Globe,
  Monitor,
  Smartphone,
  ShoppingBag,
  Layers,
};

// Icon accent colors per service
const iconColors: Record<string, string> = {
  "01": "#4FFFA4",
  "02": "#FB923C",
  "03": "#60A5FA",
  "04": "#F472B6",
  "05": "#A78BFA",
};

// Gradient accents per service
const gradients: Record<string, string> = {
  "01": "from-emerald-400/20 to-cyan-400/10",
  "02": "from-orange-400/20 to-red-400/10",
  "03": "from-blue-400/20 to-indigo-400/10",
  "04": "from-pink-400/20 to-rose-400/10",
  "05": "from-violet-400/20 to-purple-400/10",
};

export default function Services() {
  return (
    <section id="services" className="section-padding relative overflow-hidden">
      {/* Section accent glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse,rgba(123,97,255,0.05)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
            <div>
              <span className="font-mono text-xs text-accent tracking-[0.2em] uppercase">
                // What I Do
              </span>
              <h2 className="font-display font-[800] text-3xl md:text-5xl mt-3 leading-tight tracking-[-0.02em]">
                Services &<br />
                <span className="gradient-text">Expertise</span>
              </h2>
            </div>
            <p className="text-muted text-sm max-w-sm leading-relaxed md:text-right">
              From pixel-perfect frontends to robust backend systems — I build
              the full stack and everything in between.
            </p>
          </div>
        </ScrollReveal>

        {/* Bento Grid — refined layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[minmax(240px,auto)]">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon] as any;
            const isLargeFirst = service.id === "01";
            const isLargeLast = service.id === "05";
            const color = iconColors[service.id];

            return (
              <ScrollReveal
                key={service.id}
                delay={index * 0.08}
                className={`${
                  isLargeFirst
                    ? "md:row-span-2 lg:row-span-2"
                    : isLargeLast
                    ? "md:col-span-2 lg:col-span-2"
                    : ""
                }`}
              >
                <TiltCard className="h-full">
                  <div className="glass-card h-full p-7 md:p-8 relative overflow-hidden group flex flex-col">
                    {/* Background gradient wash */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${
                        gradients[service.id]
                      } opacity-0 group-hover:opacity-100 transition-opacity duration-700`}
                    />

                    {/* Background number */}
                    <span className="absolute -top-6 -right-3 font-mono text-[7rem] md:text-[9rem] font-bold text-white/[0.015] leading-none select-none group-hover:text-white/[0.04] transition-colors duration-700 pointer-events-none">
                      {service.id}
                    </span>

                    {/* Icon — clean outlined, no background square */}
                    <div className="relative z-10 mb-6">
                      <motion.div
                        className="inline-flex"
                        whileHover={{ scale: 1.15, rotate: 8 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                      >
                        <Icon
                          className="w-8 h-8 transition-all duration-500"
                          style={{ color }}
                          strokeWidth={1.5}
                        />
                      </motion.div>
                    </div>

                    {/* Content */}
                    <div className="relative z-10 flex-1 flex flex-col">
                      <h3 className="font-display font-bold text-xl mb-2.5 text-text group-hover:text-white transition-colors duration-400">
                        {service.title}
                      </h3>
                      <p className="text-muted text-sm leading-relaxed mb-6 flex-1">
                        {service.desc}
                      </p>

                      {/* Tech pills */}
                      <div className="flex flex-wrap gap-2">
                        {service.tech.map((t, ti) => (
                          <motion.span
                            key={t}
                            className="tech-pill"
                            initial={{ opacity: 0.7 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: ti * 0.05 }}
                          >
                            {t}
                          </motion.span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom border accent on hover */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 h-[2px]"
                      style={{
                        background: `linear-gradient(90deg, ${color}, rgba(123,97,255,0.6))`,
                      }}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 0 }}
                      whileHover={{ scaleX: 1 }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </TiltCard>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

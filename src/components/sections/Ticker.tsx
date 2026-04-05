"use client";

import { motion } from "framer-motion";
import TechIcon from "@/components/ui/TechIcon";

const items = [
  { label: "NEXT.JS", icon: "nextjs", color: "#ffffff" },
  { label: "RUST", icon: "rust", color: "#DEA584" },
  { label: "FLUTTER", icon: "flutter", color: "#02569B" },
  { label: "REACT", icon: "react", color: "#61DAFB" },
  { label: "ASTRO", icon: "astro", color: "#FF5D01" },
  { label: "TAURI", icon: "tauri", color: "#FFC131" },
  { label: "TAILWIND", icon: "tailwind", color: "#06B6D4" },
  { label: "ELECTRON", icon: "electron", color: "#47848F" },
  { label: "CLOUDFLARE", icon: "cloudflare", color: "#F38020" },
  { label: "TYPESCRIPT", icon: "typescript", color: "#3178C6" },
  { label: "VITE", icon: "vite", color: "#646CFF" },
  { label: "VERCEL", icon: "vercel", color: "#ffffff" },
];

export default function Ticker() {
  const content = items.map((item, i) => (
    <span
      key={i}
      className="flex-shrink-0 flex items-center gap-2.5 px-8 text-sm font-mono text-muted/40 tracking-[0.15em] uppercase whitespace-nowrap hover:text-text/70 transition-colors duration-300 group"
    >
      <span className="opacity-40 group-hover:opacity-80 transition-opacity duration-300">
        <TechIcon icon={item.icon} size={16} />
      </span>
      {item.label}
    </span>
  ));

  return (
    <div className="relative border-y border-border/40 bg-gradient-to-r from-bg via-surface/20 to-bg py-5 overflow-hidden">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          },
        }}
      >
        {content}
        {content}
        {content}
        {content}
      </motion.div>
    </div>
  );
}

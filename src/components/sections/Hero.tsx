"use client";

import { Suspense } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";
import DeferredLoad from "@/components/ui/DeferredLoad";

// Dynamic import for Three.js — no SSR
const ParticleSphere = dynamic(
  () => import("@/components/three/ParticleSphere"),
  { ssr: false }
);

// Staggered text reveal animation
const headlineVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const wordVariants: any = {
  hidden: { y: 100, opacity: 0, rotateX: -50 },
  visible: {
    y: 0,
    opacity: 1,
    rotateX: 0,
    transition: {
      duration: 0.9,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  },
};

const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: (delay: number) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, delay, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center"
    >
      {/* === THREE.JS FULLSCREEN BACKGROUND — deferred to not block LCP === */}
      <div className="absolute inset-0 z-0">
        <DeferredLoad>
          <Suspense fallback={null}>
            <ParticleSphere />
          </Suspense>
        </DeferredLoad>
      </div>

      {/* Gradient overlays for text readability */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        {/* Left fade for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent w-[65%]" />
        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent" />
        {/* Top fade */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-bg/50 to-transparent" />
        {/* Animated accent orbs */}
        <motion.div
          className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(79,255,164,0.06)_0%,transparent_60%)]"
          animate={{
            x: [0, 30, -20, 0],
            y: [0, -20, 30, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(79,255,164,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(79,255,164,0.3) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Content — on top of canvas */}
      <div className="relative z-[2] w-full max-w-[1440px] mx-auto px-6 md:px-10 lg:px-16 py-24 md:py-28">
        <div className="max-w-2xl">


          {/* Main Headline — NO overflow-hidden to prevent clipping descenders */}
          <motion.h1
            className="font-display font-[800] text-[clamp(2.8rem,6vw,5.5rem)] leading-[1.12] tracking-[-0.03em] mt-8"
            variants={headlineVariants}
            initial="hidden"
            animate="visible"
            style={{ perspective: "800px" }}
          >
            <div className="pb-3 pt-1">
              <motion.span className="block" variants={wordVariants}>
                Crafting Digital
              </motion.span>
            </div>
            <div className="pb-3 pt-1">
              <motion.span className="block" variants={wordVariants}>
                Experiences Across
              </motion.span>
            </div>
            <div className="pb-3 pt-1">
              <motion.span className="block" variants={wordVariants}>
                <span className="relative inline-block">
                  <span className="text-accent">Web</span>
                  <motion.span
                    className="absolute -bottom-1 left-0 h-[3px] bg-accent rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
                  />
                </span>
                ,{" "}
                <span className="text-accent2">Desktop</span>
              </motion.span>
            </div>
            <div className="pb-3 pt-1">
              <motion.span className="block" variants={wordVariants}>
                &amp;{" "}
                <span className="bg-gradient-to-r from-accent via-[#00E5FF] to-accent2 bg-clip-text text-transparent">
                  Mobile
                </span>
                <span className="text-accent">.</span>
              </motion.span>
            </div>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-muted text-[15px] sm:text-base max-w-xl leading-[1.75] tracking-wide mt-8"
            custom={0.9}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            Hi, I&apos;m{" "}
            <span className="text-text font-semibold">Harshavardhan</span>. I
            build high-performance web apps, cross-platform mobile apps, and
            blazing-fast desktop software.{" "}
            <span className="text-text/80 font-semibold">~3 years</span> of
            turning complex business needs into products that ship.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-wrap items-center gap-4 pt-1 mt-8"
            custom={1.1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            <MagneticButton>
              <a
                href="#projects"
                data-cursor-text="View"
                className="group relative inline-flex items-center gap-2.5 px-8 py-4 rounded-xl border border-accent/30 text-accent font-display font-semibold text-sm tracking-wide overflow-hidden transition-all duration-300 backdrop-blur-sm bg-bg/20"
              >
                <span className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-300" />
                <span className="relative">View My Work</span>
                <motion.span
                  className="relative inline-block"
                  animate={{ y: [0, 3, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  ↓
                </motion.span>
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                data-cursor-text="Let's Go"
                className="group relative inline-flex items-center gap-2.5 px-8 py-4 rounded-xl bg-accent text-bg font-display font-semibold text-sm tracking-wide overflow-hidden hover:shadow-[0_0_50px_rgba(79,255,164,0.3)] transition-all duration-300 hover:scale-[1.02]"
              >
                {/* Shimmer effect */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <Sparkles className="relative w-4 h-4" />
                <span className="relative">Hire Me</span>
                <span className="relative group-hover:translate-x-1 transition-transform duration-300">
                  →
                </span>
              </a>
            </MagneticButton>
          </motion.div>

          {/* Quick stats — inline */}
          <motion.div
            className="flex items-center gap-10 pt-6 mt-6 border-t border-border/30"
            custom={1.4}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
          >
            {[
              { value: "7+", label: "Projects" },
              { value: "3", label: "Years" },
              { value: "5", label: "Tech Stacks" },
            ].map((stat) => (
              <div key={stat.label} className="flex items-baseline gap-2">
                <span className="font-display font-[800] text-2xl text-text">
                  {stat.value}
                </span>
                <span className="font-mono text-[10px] text-muted tracking-[0.15em] uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-[2]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[10px] font-mono text-muted/50 tracking-[0.2em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="w-3.5 h-3.5 text-muted/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}

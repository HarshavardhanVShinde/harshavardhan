"use client";

import { useRef, useState } from "react";
import { motion, useMotionValue, useTransform, useScroll } from "framer-motion";
import { ExternalLink, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import ScrollReveal from "@/components/ui/ScrollReveal";

export default function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeProject, setActiveProject] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const bgX = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  return (
    <section
      id="projects"
      ref={containerRef}
      className="section-padding relative overflow-hidden"
    >
      {/* Ambient background */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x: bgX }}
      >
        <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] bg-[radial-gradient(ellipse,rgba(79,255,164,0.04)_0%,transparent_60%)]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse,rgba(123,97,255,0.04)_0%,transparent_60%)]" />
      </motion.div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
            <div>
              <span className="font-mono text-xs text-accent tracking-[0.2em] uppercase">
                // Selected Work
              </span>
              <h2 className="font-display font-[800] text-3xl md:text-5xl mt-3 leading-tight tracking-[-0.02em]">
                Featured
                <br />
                <span className="gradient-text">Projects</span>
              </h2>
            </div>
            <p className="text-muted text-sm max-w-sm leading-relaxed md:text-right">
              Products I&apos;ve shipped — from e-commerce to desktop POS
              software. Each one solving a real business problem.
            </p>
          </div>
        </ScrollReveal>

        {/* Project Cards — Featured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {projects
            .filter((p) => p.featured)
            .map((project, index) => (
              <ScrollReveal
                key={project.id}
                delay={index * 0.1}
                className={index === 0 ? "md:col-span-2" : ""}
              >
                <ProjectCard
                  project={project}
                  isLarge={index === 0}
                  isActive={activeProject === project.id}
                  onHover={() => setActiveProject(project.id)}
                  onLeave={() => setActiveProject(null)}
                />
              </ScrollReveal>
            ))}
        </div>

        {/* Other projects — smaller row */}
        <ScrollReveal delay={0.2}>
          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {projects
              .filter((p) => !p.featured)
              .map((project, index) => (
                <ScrollReveal key={project.id} delay={index * 0.08}>
                  <ProjectCard
                    project={project}
                    isLarge={false}
                    isActive={activeProject === project.id}
                    onHover={() => setActiveProject(project.id)}
                    onLeave={() => setActiveProject(null)}
                  />
                </ScrollReveal>
              ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

interface ProjectCardProps {
  project: (typeof projects)[number];
  isLarge: boolean;
  isActive: boolean;
  onHover: () => void;
  onLeave: () => void;
}

function ProjectCard({
  project,
  isLarge,
  isActive,
  onHover,
  onLeave,
}: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  // Dynamic spotlight gradient
  const spotlightBackground = useTransform(
    [mouseX, mouseY],
    ([x, y]: number[]) =>
      `radial-gradient(600px circle at ${(x as number) * 100}% ${(y as number) * 100}%, rgba(79,255,164,0.06), transparent 40%)`
  );

  return (
    <motion.div
      ref={cardRef}
      className={`group relative overflow-hidden rounded-2xl border transition-all duration-500 ${
        isActive
          ? "border-accent/25 shadow-[0_0_50px_rgba(79,255,164,0.08)]"
          : "border-border/60 hover:border-white/10"
      } ${isLarge ? "min-h-[350px] md:min-h-[420px]" : "min-h-[300px]"}`}
      style={{ background: "rgba(14, 17, 23, 0.4)", backdropFilter: "blur(12px)" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35 }}
    >
      {/* Spotlight follow effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: spotlightBackground }}
      />

      {/* Gradient background */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-40 transition-opacity duration-700`}
      />

      {/* Top accent line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accent to-transparent"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.5 }}
      />

      {/* Content layout */}
      <div
        className={`relative h-full p-7 md:p-9 flex ${
          isLarge
            ? "flex-col md:flex-row md:items-center gap-8"
            : "flex-col"
        }`}
      >
        {/* Project visual / placeholder */}
        <div
          className={`relative ${
            isLarge ? "md:w-1/2" : "w-full"
          } flex-shrink-0`}
        >
          <div
            className={`relative overflow-hidden rounded-xl bg-bg/40 border border-white/[0.04] ${
              isLarge ? "h-48 md:h-72" : "h-40"
            } group-hover:border-accent/10 transition-colors duration-500`}
          >
            {/* Gradient pattern fill */}
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                className={`text-[4rem] ${
                  isLarge ? "md:text-[6rem]" : ""
                } font-display font-[800] text-white/[0.03] group-hover:text-white/[0.07] transition-colors duration-700 select-none`}
                whileHover={{ scale: 1.05 }}
              >
                {project.title
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </motion.div>
            </div>

            {/* Decorative corner accents */}
            <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-accent/10 rounded-tl-lg group-hover:border-accent/30 transition-colors duration-500" />
            <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-accent2/10 rounded-br-lg group-hover:border-accent2/30 transition-colors duration-500" />

            {/* Live indicator */}
            {project.live && (
              <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-bg/70 backdrop-blur-md border border-accent/20">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-accent" />
                </span>
                <span className="text-[10px] font-mono text-accent tracking-wider uppercase">
                  Live
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Text content */}
        <div className={`flex flex-col flex-1 ${isLarge ? "" : "mt-5"}`}>
          <span className="text-[11px] font-mono text-accent/60 tracking-[0.15em] uppercase mb-2">
            {project.category}
          </span>

          <h3
            className={`font-display font-bold text-text group-hover:text-white transition-colors duration-300 ${
              isLarge ? "text-2xl md:text-3xl mb-3" : "text-lg mb-2"
            }`}
          >
            {project.title}
          </h3>

          <p
            className={`text-muted leading-relaxed mb-5 flex-1 ${
              isLarge ? "text-sm md:text-base" : "text-sm"
            }`}
          >
            {project.desc}
          </p>

          {/* Tech pills */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tech.map((t) => (
              <span key={t} className="tech-pill text-[10px]">
                {t}
              </span>
            ))}
          </div>

          {/* Link */}
          {project.live && (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted group-hover:text-accent transition-colors duration-300 w-fit"
              whileHover={{ x: 4 }}
            >
              <span>View Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </motion.a>
          )}
        </div>
      </div>

      {/* Bottom gradient line on hover */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-accent via-[#00E5FF] to-accent2"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        style={{ transformOrigin: "left" }}
        transition={{ duration: 0.5 }}
      />

      {/* Hover border glow */}
      <div className="absolute inset-0 rounded-2xl border border-accent/0 group-hover:border-accent/10 transition-colors duration-500 pointer-events-none" />
    </motion.div>
  );
}

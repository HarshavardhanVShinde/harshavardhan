"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import MagneticButton from "@/components/ui/MagneticButton";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? "bg-bg/70 backdrop-blur-2xl border-b border-border/50 shadow-[0_4px_30px_rgba(0,0,0,0.3)]"
            : "bg-transparent"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 flex items-center justify-between h-16 md:h-20">
          {/* Brand name — clean text-only */}
          <a href="#hero" className="flex items-center group">
            <span className="font-display font-bold text-base text-text leading-tight tracking-wide">
              Harsha<span className="text-accent">.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative px-4 py-2 text-sm text-muted hover:text-accent transition-colors duration-200 font-medium group"
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-accent rounded-full group-hover:w-1/2 transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:block">
            <MagneticButton>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-bg font-display font-semibold text-xs tracking-wide hover:shadow-[0_0_30px_rgba(79,255,164,0.3)] transition-all duration-300 hover:scale-[1.03]"
              >
                Contact
              </a>
            </MagneticButton>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden text-text p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Sidebar */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[99] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-bg/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />

            {/* Sidebar drawer */}
            <motion.div
              className="absolute top-0 right-0 bottom-0 w-[80%] max-w-[320px] bg-surface border-l border-border/50 shadow-2xl flex flex-col px-8 py-24"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
            >
              {/* Close button inside sidebar */}
              <button
                className="absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center bg-bg border border-border text-muted hover:text-accent hover:border-accent/30 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-[10px] font-mono text-muted/40 uppercase tracking-[0.2em] mb-12">
                Navigation Menu
              </span>

              <nav className="flex flex-col gap-8">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    className="group relative font-display font-medium text-3xl text-text hover:text-accent transition-colors w-fit"
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + i * 0.1, duration: 0.5, ease: "easeOut" }}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <span className="relative z-10">{link.label}</span>
                    <span className="absolute left-0 bottom-1 w-0 h-3 bg-accent/20 rounded-full -z-0 group-hover:w-full transition-all duration-300" />
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="mt-auto pt-10 border-t border-border/40"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                <a
                  href="#contact"
                  className="group relative inline-flex items-center justify-center w-full gap-2 px-6 py-4 rounded-xl bg-accent text-bg font-display font-semibold text-sm hover:shadow-[0_0_30px_rgba(79,255,164,0.3)] transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="w-2 h-2 rounded-full bg-bg animate-pulse" />
                  Hire Me Today
                  <span className="absolute inset-0 bg-white/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                </a>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

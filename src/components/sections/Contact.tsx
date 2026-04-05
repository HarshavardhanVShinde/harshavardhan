"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function TwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
import ScrollReveal from "@/components/ui/ScrollReveal";
import MagneticButton from "@/components/ui/MagneticButton";

interface ContactForm {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  message: string;
}

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>();

  const onSubmit = async (data: ContactForm) => {
    setIsSubmitting(true);
    
    const recipient = "harshavardhan.v.shinde@gmail.com";
    const subject = encodeURIComponent(`New Inquiry: ${data.projectType} from ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\n` +
      `Email: ${data.email}\n` +
      `Project Type: ${data.projectType}\n` +
      `Budget: ${data.budget}\n\n` +
      `Message:\n${data.message}`
    );

    // Give a slight delay for UI feedback
    await new Promise((r) => setTimeout(r, 600));
    
    // Open Gmail / Default mail client
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset form after a few seconds
    setTimeout(() => {
      setIsSubmitted(false);
      reset();
    }, 4000);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden" style={{ position: 'relative' }}>
      <div className="blob-accent2 -bottom-40 -right-40 opacity-30" />

      <div className="max-w-4xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="font-mono text-xs text-accent tracking-widest uppercase">
              Get in Touch
            </span>
            <h2 className="font-display font-[800] text-3xl md:text-5xl mt-3">
              Let&apos;s Build Something.
            </h2>
            <p className="text-muted mt-4 max-w-md mx-auto">
              Fill out the form below or email me directly at{" "}
              <a href="mailto:harshavardhan.v.shinde@gmail.com" className="text-accent hover:underline">
                harshavardhan.v.shinde@gmail.com
              </a>
              .
            </p>
          </div>
        </ScrollReveal>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4 }}
            >
              <ScrollReveal delay={0.15}>
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="glass-card p-6 md:p-10 space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Name
                      </label>
                      <input
                        {...register("name", { required: "Name is required" })}
                        className="form-input"
                        placeholder="Your name"
                      />
                      {errors.name && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-400 text-xs mt-1.5 font-mono"
                        >
                          {errors.name.message}
                        </motion.p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Email
                      </label>
                      <input
                        {...register("email", { required: "Email is required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" } })}
                        type="email"
                        className="form-input"
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-400 text-xs mt-1.5 font-mono"
                        >
                          {errors.email.message}
                        </motion.p>
                      )}
                    </div>

                    {/* Project Type */}
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Project Type
                      </label>
                      <select
                        {...register("projectType", { required: "Please select a project type" })}
                        className="form-input"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select type
                        </option>
                        <option value="web-app">Web App</option>
                        <option value="desktop-app">Desktop App</option>
                        <option value="mobile-app">Mobile App</option>
                        <option value="e-commerce">E-Commerce</option>
                        <option value="other">Other</option>
                      </select>
                      {errors.projectType && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-400 text-xs mt-1.5 font-mono"
                        >
                          {errors.projectType.message}
                        </motion.p>
                      )}
                    </div>

                    {/* Budget */}
                    <div>
                      <label className="block text-sm font-medium text-text mb-2">
                        Budget Range
                      </label>
                      <select
                        {...register("budget", { required: "Please select a budget range" })}
                        className="form-input"
                        defaultValue=""
                      >
                        <option value="" disabled>
                          Select budget
                        </option>
                        <option value="<20k">{"< ₹20k"}</option>
                        <option value="20k-50k">₹20k – ₹50k</option>
                        <option value="50k-1L">₹50k – ₹1L</option>
                        <option value="1L+">₹1L+</option>
                        <option value="talk">Let&apos;s talk</option>
                      </select>
                      {errors.budget && (
                        <motion.p
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="text-red-400 text-xs mt-1.5 font-mono"
                        >
                          {errors.budget.message}
                        </motion.p>
                      )}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">
                      Message
                    </label>
                    <textarea
                      {...register("message", { required: "Message is required", minLength: { value: 20, message: "Message must be at least 20 characters" } })}
                      rows={5}
                      className="form-input resize-none"
                      placeholder="Tell me about your project..."
                    />
                    {errors.message && (
                      <motion.p
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-400 text-xs mt-1.5 font-mono"
                      >
                        {errors.message.message}
                      </motion.p>
                    )}
                  </div>

                  {/* Submit */}
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-accent text-bg font-display font-semibold text-sm tracking-wide hover:shadow-[0_0_30px_rgba(79,255,164,0.3)] transition-all duration-300 hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <motion.div
                            className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{
                              duration: 1,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                          Sending…
                        </>
                      ) : (
                        <>
                          Send Message
                          <Send className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                        </>
                      )}
                    </button>
                  </MagneticButton>
                </form>
              </ScrollReveal>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-12 md:p-16 text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                  delay: 0.2,
                }}
              >
                <CheckCircle className="w-16 h-16 text-accent mx-auto mb-6" />
              </motion.div>
              <h3 className="font-display font-bold text-2xl mb-2">
                Message received.
              </h3>
              <p className="text-muted">
                I&apos;ll get back to you within 24 hours.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Social links */}
        <ScrollReveal delay={0.3}>
          <div className="flex items-center justify-center gap-4 mt-10">
            {[
              {
                icon: GithubIcon,
                href: "https://github.com/harshavardhan",
                label: "GitHub",
              },
              {
                icon: LinkedinIcon,
                href: "https://linkedin.com/in/harshavardhan",
                label: "LinkedIn",
              },
              {
                icon: TwitterIcon,
                href: "https://x.com/harshavardhan",
                label: "Twitter/X",
              },
            ].map((social) => (
              <MagneticButton key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl bg-surface border border-border flex items-center justify-center text-muted hover:text-accent hover:border-accent/30 transition-all duration-300"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              </MagneticButton>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

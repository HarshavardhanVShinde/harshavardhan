"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  as?: "button" | "a" | "div";
  href?: string;
  target?: string;
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  as = "div",
  href,
  target,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 150, damping: 15 });
  const y = useSpring(rawY, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    rawX.set((e.clientX - cx) * 0.35);
    rawY.set((e.clientY - cy) * 0.35);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const Component = motion.div;

  const inner =
    as === "a" ? (
      <a href={href} target={target} className="block w-full h-full">
        {children}
      </a>
    ) : (
      children
    );

  return (
    <Component
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={className}
      data-magnetic
    >
      {inner}
    </Component>
  );
}

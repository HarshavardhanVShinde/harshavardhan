"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { motion, useMotionValue, useSpring, animate } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isTouch, setIsTouch] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const trailCount = 5;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { damping: 20, stiffness: 300 });
  const springY = useSpring(y, { damping: 20, stiffness: 300 });

  // Trails with different spring configs for staggered effect
  const trails = Array.from({ length: trailCount }, (_, i) => ({
    x: useSpring(x, { damping: 30 + i * 8, stiffness: 200 - i * 30 }),
    y: useSpring(y, { damping: 30 + i * 8, stiffness: 200 - i * 30 }),
  }));

  useEffect(() => {
    const isTouchDevice =
      window.matchMedia("(hover: none)").matches ||
      "ontouchstart" in window;
    setIsTouch(isTouchDevice);
    if (isTouchDevice) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const hoverEl = target.closest("a, button, [data-magnetic], [data-cursor-hover]");
      if (hoverEl) {
        setIsHovering(true);
        const text = hoverEl.getAttribute("data-cursor-text");
        if (text) setCursorText(text);
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("a, button, [data-magnetic], [data-cursor-hover]")) {
        setIsHovering(false);
        setCursorText("");
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener("mousemove", move);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [x, y]);

  if (isTouch) return null;

  return (
    <>
      {/* Trailing particles — fade out */}
      {trails.map((trail, i) => (
        <motion.div
          key={i}
          className="fixed top-0 left-0 rounded-full pointer-events-none z-[9996]"
          style={{
            x: trail.x,
            y: trail.y,
            translateX: "-50%",
            translateY: "-50%",
            width: 4 - i * 0.5,
            height: 4 - i * 0.5,
            backgroundColor: `rgba(79, 255, 164, ${0.3 - i * 0.05})`,
          }}
        />
      ))}

      {/* Inner dot — instant follow */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999]"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isClicking ? 6 : 8,
          height: isClicking ? 6 : 8,
          backgroundColor: isHovering
            ? "rgba(79, 255, 164, 1)"
            : "rgba(79, 255, 164, 0.9)",
        }}
        transition={{ type: "spring", stiffness: 500, damping: 25 }}
      />

      {/* Outer ring — spring lag with glow */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9998] flex items-center justify-center"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 64 : isClicking ? 28 : 40,
          height: isHovering ? 64 : isClicking ? 28 : 40,
          borderWidth: isHovering ? 2 : 1,
          borderColor: isHovering
            ? "rgba(79, 255, 164, 0.6)"
            : "rgba(79, 255, 164, 0.3)",
          backgroundColor: isHovering
            ? "rgba(79, 255, 164, 0.08)"
            : "transparent",
          boxShadow: isHovering
            ? "0 0 20px rgba(79, 255, 164, 0.15), inset 0 0 20px rgba(79, 255, 164, 0.05)"
            : "none",
        }}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
      >
        {/* Cursor text label */}
        {cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="text-[9px] font-mono text-accent tracking-wider uppercase whitespace-nowrap"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>

      {/* Ambient glow around cursor */}
      <motion.div
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9995]"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: 120,
          height: 120,
          background:
            "radial-gradient(circle, rgba(79,255,164,0.04) 0%, transparent 70%)",
        }}
      />
    </>
  );
}

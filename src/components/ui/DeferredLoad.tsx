"use client";

import { useEffect, useState } from "react";

/**
 * Defers rendering of children until after the page has loaded and become idle.
 * Critical for LCP: heavy components (Three.js, CustomCursor, NoiseBg) must not
 * block the initial paint.
 */
export default function DeferredLoad({ children }: { children: React.ReactNode }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // Use requestIdleCallback if available, otherwise setTimeout
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(() => setShow(true), { timeout: 3000 });
      return () => cancelIdleCallback(id);
    } else {
      const timer = setTimeout(() => setShow(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  if (!show) return null;
  return <>{children}</>;
}

"use client";

import { useEffect, useState } from "react";

/**
 * Returns `true` on phone viewports (< 768px) after hydration so SSR remains deterministic
 * while mobile gets native momentum scroll, 1-tap navigation, and lighter GPU budgets.
 */
export function useIsMobile(breakpointPx = 767): boolean {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${breakpointPx}px)`);
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, [breakpointPx]);

  return isMobile;
}

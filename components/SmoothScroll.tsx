"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scroll: Lenis | undefined;

    function syncPreference() {
      scroll?.destroy();
      if (reducedMotion.matches) return;
      scroll = new Lenis({
        autoRaf: true,
        lerp: 0.14,
        stopInertiaOnNavigate: true,
        prevent: element => element.tagName === "TEXTAREA",
      });
    }

    syncPreference();
    reducedMotion.addEventListener("change", syncPreference);
    return () => {
      reducedMotion.removeEventListener("change", syncPreference);
      scroll?.destroy();
    };
  }, []);

  return null;
}

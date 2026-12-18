"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

export default function ServiceReveal({ children }: { children: React.ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!container.current) return;
    const cards = container.current.querySelectorAll(".service-card");
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const animations = gsap.context(() => {
        gsap.set(cards, { x: 60, opacity: 0 });
      });

      function reveal(batch: Element[]) {
        animations.add(() => {
          gsap.to(batch, {
            x: 0,
            opacity: 1,
            ease: "power3.out",
            duration: 0.75,
            stagger: 0.12,
            overwrite: true,
            clearProps: "transform,opacity",
          });
        });
      }

      const observer = new IntersectionObserver(entries => {
        const visible = entries.filter(entry => entry.isIntersecting).map(entry => entry.target);
        visible.forEach(card => observer.unobserve(card));
        if (visible.length) reveal(visible);
      });
      cards.forEach(card => observer.observe(card));

      return () => {
        observer.disconnect();
        animations.revert();
      };
    });
    return () => media.revert();
  }, []);

  return <div ref={container} className="service-reveal">{children}</div>;
}

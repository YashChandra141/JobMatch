"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

export function HeroScene({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;

    const fades = root.querySelectorAll(".hero-fade");
    const glow = root.querySelector(".hero-glow");

    gsap.set([...fades, glow].filter(Boolean), { opacity: 1, y: 0, scale: 1 });

    const ctx = gsap.context(() => {
      if (fades.length) {
        gsap.fromTo(
          fades,
          { opacity: 0, y: 32 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "opacity,transform",
          }
        );
      }
      if (glow) {
        gsap.fromTo(
          glow,
          { opacity: 0, scale: 0.95 },
          {
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "power2.out",
            clearProps: "opacity,transform",
          }
        );
      }
    }, root);

    return () => {
      ctx.revert();
      gsap.set([...fades, glow].filter(Boolean), { opacity: 1, y: 0, scale: 1 });
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}

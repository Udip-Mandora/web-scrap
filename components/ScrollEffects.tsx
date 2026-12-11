"use client";

import { useEffect } from "react";

/*
 * Reveal on scroll and timeline lighting.
 * Content is visible in the server HTML. Only elements that start below the first screen
 * are hidden here, and a safety timer reveals everything after seven seconds.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const steps = Array.from(document.querySelectorAll<HTMLElement>("#steps li"));
    const lightAll = () => steps.forEach((s) => s.classList.add("lit"));

    if (reduce || !("IntersectionObserver" in window)) {
      lightAll();
      return;
    }

    const items = Array.from(document.querySelectorAll<HTMLElement>(".reveal")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight
    );
    items.forEach((el) => el.classList.add("pending"));

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.remove("pending");
          if (el.parentElement?.id === "steps") el.classList.add("lit");
          io.unobserve(el);
        }
      },
      { threshold: 0.2 }
    );
    items.forEach((el) => io.observe(el));

    /* steps already on screen at load still light up */
    steps.forEach((s) => {
      if (!items.includes(s)) s.classList.add("lit");
    });

    const safety = window.setTimeout(() => {
      items.forEach((el) => el.classList.remove("pending"));
      lightAll();
    }, 7000);

    return () => {
      io.disconnect();
      window.clearTimeout(safety);
    };
  }, []);

  return null;
}

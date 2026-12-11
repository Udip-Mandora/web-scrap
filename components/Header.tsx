"use client";

import { useEffect, useState } from "react";

const NAV = [
  { id: "services", label: "Services" },
  { id: "example", label: "Example" },
  { id: "process", label: "Process" },
  { id: "websites", label: "Websites" },
  { id: "faq", label: "Questions" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  /* highlight the link for the section crossing 35% of the viewport height */
  useEffect(() => {
    const secs = Array.from(document.querySelectorAll<HTMLElement>("main section"));
    const onScroll = () => {
      const probe = window.innerHeight * 0.35;
      let cur: string | null = null;
      for (const s of secs) {
        const r = s.getBoundingClientRect();
        if (r.top <= probe && r.bottom > probe) cur = s.id;
      }
      setCurrent(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="top">
      <div className="wrap">
        <a className="logo" href="#home">
          <b>Mandora<i>.</i></b>
          <span>Data and web</span>
        </a>
        <nav aria-label="Main">
          <ul className={open ? "links open" : "links"} id="navLinks">
            {NAV.map((n) => (
              <li key={n.id}>
                <a
                  href={`#${n.id}`}
                  className={current === n.id ? "on" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="topActions">
          <button
            className="menuBtn"
            type="button"
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen((o) => !o)}
          >
            Menu
          </button>
          <a className="btn small" href="#contact">Talk to us</a>
        </div>
      </div>
    </header>
  );
}

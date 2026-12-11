"use client";

import { useEffect, useRef } from "react";

const ROWS = [
  ["Ceramic pour over set", "$42.00", "$48.00", "In stock", "4.6"],
  ["Linen throw blanket", "$68.50", "$68.50", "Low", "4.8"],
  ["Walnut desk tray", "$29.00", "$34.00", "In stock", "4.4"],
  ["Glass storage jars", "$34.00", "$34.00", "Sold out", "4.7"],
];

const PRODUCTS = [
  { name: "Ceramic pour over set", price: "$42.00", was: "$48.00", badge: "Only 3 left", stars: 4, reviews: 212 },
  { name: "Linen throw blanket", price: "$68.50", was: "", badge: "Selling fast", stars: 5, reviews: 96 },
  { name: "Walnut desk tray", price: "$29.00", was: "$34.00", badge: "Save 15%", stars: 4, reviews: 58 },
  { name: "Glass storage jars", price: "$34.00", was: "", badge: "Back soon", stars: 5, reviews: 140 },
];

export default function CompareSlider() {
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const touched = useRef(false);

  const setP = (v: number) => boxRef.current?.style.setProperty("--p", v + "%");

  /* intro: ease from 90 to 50 over 1.4s after 600ms, cancelled by any touch, skipped for reduced motion */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const input = inputRef.current;
    if (!input) return;
    const from = 90, to = 50;
    let t0: number | null = null;
    let raf = 0;
    input.value = String(from);
    setP(from);
    const tick = (ts: number) => {
      if (touched.current) return;
      if (t0 === null) t0 = ts;
      const k = Math.min((ts - t0) / 1400, 1);
      const e = 1 - Math.pow(1 - k, 3);
      const v = from + (to - from) * e;
      input.value = String(v);
      setP(v);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    const timer = window.setTimeout(() => { raf = requestAnimationFrame(tick); }, 600);
    return () => { window.clearTimeout(timer); cancelAnimationFrame(raf); };
  }, []);

  return (
    <figure className="compareWrap">
      <div className="compare" ref={boxRef}>
        <div className="layer dataLayer">
          <span className="tagLabel">In your dataset</span>
          <div className="sheet" role="table" aria-label="Example dataset">
            <div className="tr th" role="row">
              {["Product", "Price", "Was", "Stock", "Rating"].map((h) => (
                <span key={h} role="columnheader">{h}</span>
              ))}
            </div>
            {ROWS.map((r) => (
              <div className="tr" role="row" key={r[0]}>
                {r.map((c, i) => <span key={i} role="cell">{c}</span>)}
              </div>
            ))}
          </div>
          <span className="dataNote">One row per product, ready for a spreadsheet, a database or an API.</span>
        </div>

        <div className="layer pageLayer">
          <span className="tagLabel">On the website</span>
          <div className="mockTop">
            <b>Hearth and Home</b>
            <span>Shop &nbsp; Sale &nbsp; Journal &nbsp; Basket (2)</span>
          </div>
          <div className="banner">SALE ENDS SOON. Free delivery on orders over $50</div>
          <div className="mockGrid">
            {PRODUCTS.map((p) => (
              <div className="prod" key={p.name}>
                <div className="img" />
                <b>{p.name}</b>
                <div>{p.price}{p.was && <s>{p.was}</s>}</div>
                <em>{p.badge}</em>
                <div className="stars">
                  {"★".repeat(p.stars)}{"☆".repeat(5 - p.stars)} ({p.reviews})
                </div>
              </div>
            ))}
          </div>
          <div className="cookie">We use cookies to improve your experience. Accept all</div>
        </div>

        <input
          ref={inputRef}
          type="range"
          min={8}
          max={92}
          defaultValue={50}
          aria-label="Compare the website with the dataset. Move left or right."
          onInput={(e) => { touched.current = true; setP(Number(e.currentTarget.value)); }}
          onPointerDown={() => { touched.current = true; }}
          onKeyDown={() => { touched.current = true; }}
        />
        <div className="handle" aria-hidden="true"><i>{"‹›"}</i></div>
      </div>
      <figcaption>Drag the handle. It is the same page, seen two ways. Example data for illustration.</figcaption>
    </figure>
  );
}

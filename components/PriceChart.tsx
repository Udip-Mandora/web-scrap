"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { DAYS, money, stores } from "@/lib/priceData";

const Y_MIN = 24;
const Y_MAX = 34;
const SSR_WIDTH = 640;

export default function PriceChart() {
  const plotRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);

  const [W, setW] = useState(SSR_WIDTH);
  const [on, setOn] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(stores.map((s) => [s.id, true]))
  );
  const [active, setActive] = useState(-1);
  const [showTable, setShowTable] = useState(false);

  /* draw from the container width and redraw on resize */
  useLayoutEffect(() => {
    const plot = plotRef.current;
    if (!plot) return;
    const measure = () => setW(Math.max(plot.clientWidth, 280));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(plot);
    return () => ro.disconnect();
  }, []);

  const H = W < 520 ? 280 : 340;
  const wide = W >= 540;
  const m = { l: 46, r: wide ? 126 : 14, t: 14, b: 46 };
  const pw = W - m.l - m.r;
  const ph = H - m.t - m.b;
  const x = (i: number) => m.l + (i * pw) / (DAYS - 1);
  const y = (v: number) => m.t + (1 - (v - Y_MIN) / (Y_MAX - Y_MIN)) * ph;
  const visible = stores.filter((s) => on[s.id]);

  /* place the tooltip once its width is known; flip left near the right edge */
  useLayoutEffect(() => {
    const tip = tipRef.current;
    if (!tip || active < 0) return;
    const xi = x(active);
    const tw = tip.offsetWidth;
    let left = xi + 16;
    if (left + tw > W) left = xi - tw - 16;
    tip.style.left = Math.max(0, left) + "px";
    tip.style.top = m.t + 6 + "px";
  });

  const toggle = (id: string) => {
    setOn((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!stores.some((s) => next[s.id])) return prev; /* never hide all three */
      return next;
    });
  };

  const show = (i: number) => setActive(Math.max(0, Math.min(DAYS - 1, i)));
  const hide = () => setActive(-1);

  const idxFrom = (ev: React.PointerEvent) => {
    const svg = svgRef.current;
    if (!svg) return 0;
    const r = svg.getBoundingClientRect();
    const px = (ev.clientX - r.left) * (W / r.width);
    return Math.round((px - m.l) / (pw / (DAYS - 1)));
  };

  const onKey = (ev: React.KeyboardEvent) => {
    const clamp = (i: number) => Math.max(0, Math.min(DAYS - 1, i));
    if (ev.key === "ArrowRight") { ev.preventDefault(); setActive((a) => clamp(a < 0 ? 0 : a + 1)); }
    else if (ev.key === "ArrowLeft") { ev.preventDefault(); setActive((a) => clamp(a < 0 ? DAYS - 1 : a - 1)); }
    else if (ev.key === "Escape") hide();
  };

  const stepPath = (v: number[]) => {
    let d = `M${x(0)} ${y(v[0])}`;
    for (let i = 1; i < DAYS; i++) d += ` L${x(i)} ${y(v[i - 1])} L${x(i)} ${y(v[i])}`;
    return d;
  };

  const gridValues: number[] = [];
  for (let v = Y_MIN; v <= Y_MAX; v += 2) gridValues.push(v);
  const dayTicks: number[] = [];
  for (let d = 0; d < DAYS; d += 2) dayTicks.push(d);

  return (
    <div className="chartCard">
      <div className="chartHead">
        <h3>Walnut desk tray, price by store</h3>
        <small>US dollars, example data</small>
      </div>

      <div className="legend" role="group" aria-label="Show or hide a store">
        {stores.map((s) => (
          <button
            key={s.id}
            type="button"
            className="lg"
            aria-pressed={on[s.id]}
            style={{ "--c": s.color } as React.CSSProperties}
            onClick={() => toggle(s.id)}
          >
            <i />
            <span>{s.name}</span>
          </button>
        ))}
      </div>

      <div className="plot" ref={plotRef}>
        <svg
          ref={svgRef}
          viewBox={`0 0 ${W} ${H}`}
          role="img"
          tabIndex={0}
          aria-label="Line chart of one product's price at three stores over 14 days. Use left and right arrow keys to read each day."
          onKeyDown={onKey}
          onBlur={hide}
          onPointerLeave={() => { if (document.activeElement !== svgRef.current) hide(); }}
        >
          {gridValues.map((v) => (
            <g key={v}>
              <line className="grid" x1={m.l} x2={W - m.r} y1={y(v)} y2={y(v)} />
              <text className="tick" x={m.l - 10} y={y(v) + 4} textAnchor="end">${v}</text>
            </g>
          ))}
          {dayTicks.map((d) => (
            <text key={d} className="tick" x={x(d)} y={H - 24} textAnchor="middle">{d + 1}</text>
          ))}
          <text className="axisTitle" x={m.l + pw / 2} y={H - 6} textAnchor="middle">Day</text>
          <line className="baseline" x1={m.l} x2={W - m.r} y1={y(Y_MIN)} y2={y(Y_MIN)} />

          {visible.map((s) => (
            <g key={s.id}>
              <path className="series" d={stepPath(s.v)} style={{ stroke: s.color }} />
              {wide && (
                <>
                  <line
                    className="endKey"
                    x1={x(DAYS - 1) + 8}
                    x2={x(DAYS - 1) + 20}
                    y1={y(s.v[DAYS - 1])}
                    y2={y(s.v[DAYS - 1])}
                    style={{ stroke: s.color }}
                  />
                  <text className="endLabel" x={x(DAYS - 1) + 26} y={y(s.v[DAYS - 1]) + 4}>{s.name}</text>
                </>
              )}
            </g>
          ))}

          {active >= 0 && (
            <>
              <line className="cross" x1={x(active)} x2={x(active)} y1={m.t} y2={y(Y_MIN)} />
              {visible.map((s) => (
                <circle key={s.id} className="dot" r={5} cx={x(active)} cy={y(s.v[active])} style={{ fill: s.color }} />
              ))}
            </>
          )}

          <rect
            x={m.l - 10}
            y={m.t}
            width={pw + 20}
            height={ph + 8}
            fill="transparent"
            onPointerMove={(ev) => show(idxFrom(ev))}
            onPointerDown={(ev) => show(idxFrom(ev))}
          />
        </svg>

        {active >= 0 && (
          <div className="tip" ref={tipRef}>
            <div className="tipHead">Day {active + 1}</div>
            {visible.map((s) => (
              <div className="tipRow" key={s.id} style={{ "--c": s.color } as React.CSSProperties}>
                <i />
                <span>{s.name}</span>
                <b>{money(s.v[active])}</b>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="chartFoot">
        <small>Prices hold until the next change, so the lines step.</small>
        <button
          className="tblBtn"
          type="button"
          aria-expanded={showTable}
          aria-controls="dataTable"
          onClick={() => setShowTable((t) => !t)}
        >
          {showTable ? "Hide the table" : "View as a table"}
        </button>
      </div>

      <div className="dataTable" id="dataTable" hidden={!showTable}>
        <table>
          <thead>
            <tr>
              <th scope="col">Day</th>
              {stores.map((s) => <th scope="col" key={s.id}>{s.name}</th>)}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: DAYS }, (_, i) => (
              <tr key={i}>
                <td>{i + 1}</td>
                {stores.map((s) => <td key={s.id}>{money(s.v[i])}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

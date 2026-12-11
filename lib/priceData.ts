/* Example data for illustration only. Replace with real, permitted data before using it as evidence. */

export type Store = {
  id: string;
  name: string;
  color: string;
  v: number[];
};

export const DAYS = 14;

export const stores: Store[] = [
  { id: "oak", name: "Oak Lane", color: "var(--s1)", v: [29.0, 29.0, 29.0, 28.5, 28.5, 28.5, 28.5, 27.0, 27.0, 27.0, 29.0, 29.0, 29.0, 29.0] },
  { id: "hearth", name: "Hearth and Home", color: "var(--s2)", v: [31.5, 31.5, 31.5, 31.5, 30.0, 30.0, 30.0, 30.0, 26.5, 26.5, 26.5, 28.0, 28.0, 28.0] },
  { id: "loom", name: "Loom Row", color: "var(--s3)", v: [33.0, 33.0, 33.0, 33.0, 33.0, 33.0, 32.0, 32.0, 32.0, 32.0, 31.0, 31.0, 31.0, 31.0] },
];

export function money(v: number): string {
  return "$" + v.toFixed(2);
}

/* Insight sentence, computed from the data rather than written by hand. */
export function buildInsight(list: Store[] = stores, days: number = DAYS): string {
  let low = { v: Infinity, s: "", d: 0 };
  let changes = 0;
  for (const s of list) {
    s.v.forEach((v, i) => {
      if (v < low.v) low = { v, s: s.name, d: i + 1 };
      if (i > 0 && v !== s.v[i - 1]) changes++;
    });
  }
  const last = list.map((s) => s.v[days - 1]);
  const spread = Math.max(...last) - Math.min(...last);
  const count = list.length === 3 ? "three" : String(list.length);
  return (
    `Across ${days} days the ${count} stores changed their price ${changes} times. ` +
    `The lowest price was ${money(low.v)} at ${low.s} on day ${low.d}, ` +
    `and by day ${days} the gap between the cheapest and dearest store was ${money(spread)}.`
  );
}

"use client";

import { useEffect, useState } from "react";
import { CardVideo } from "@/components/sections/Filmstrip";
import { copy } from "@/content/copy";

export type GridTile = { src: string; kind: "video" | "image"; alt: string };

const TILE = "aspect-[1.6] w-full rounded-[4px] bg-card object-cover";
const STORE = "grid-columns";

const OPTIONS = [
  { n: 3, label: copy.work.gridThree },
  { n: 2, label: copy.work.gridTwo },
] as const;

// From sm; a phone always gets one column, so the chips are hidden there.
const COLS: Record<number, string> = { 3: "sm:grid-cols-3", 2: "sm:grid-cols-2" };

/** The grid with a choice of 3 or 2 across, remembered between visits. (No 1 across: the media isn't sharp enough that large.) */
export default function WorkGridView({ tiles }: { tiles: GridTile[] }) {
  const [cols, setCols] = useState<number>(3);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(STORE));
      if (saved === 2 || saved === 3) setCols(saved);
    } catch {}
  }, []);

  const choose = (n: number) => {
    setCols(n);
    try {
      localStorage.setItem(STORE, String(n));
    } catch {}
  };

  return (
    <main className="px-4 pb-24 pt-20">
      <div role="radiogroup" aria-label={copy.a11y.gridColumns} className="mx-auto mb-6 hidden w-fit gap-0.5 rounded-full bg-bg-weak-50 p-1 sm:flex">
        {OPTIONS.map(({ n, label }) => {
          const active = cols === n;
          return (
            <button
              key={n}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => choose(n)}
              className={[
                "h-7 rounded-full px-3 text-[14px] leading-none transition-colors duration-100",
                active ? "bg-bg-white-0 text-text-strong-950 shadow-xs" : "text-text-soft-400 hover:text-text-sub-600",
              ].join(" ")}
            >
              {label}
            </button>
          );
        })}
      </div>
      <div className={`grid grid-cols-1 gap-4 ${COLS[cols]}`}>
        {tiles.map((t) =>
          t.kind === "video" ? (
            <CardVideo key={t.src} src={t.src} className={TILE} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element -- static exports into a fixed slot, as in Filmstrip
            <img key={t.src} src={t.src} alt={t.alt} loading="lazy" decoding="async" className={TILE} />
          ),
        )}
      </div>
    </main>
  );
}

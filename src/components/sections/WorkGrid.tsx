import { CardVideo } from "@/components/sections/Filmstrip";
import { workMedia } from "@/content/workMedia";
import { copy } from "@/content/copy";

const TILE = "aspect-[1.6] w-full rounded-[4px] bg-card object-cover";

/**
 * Every piece of work on one page: no text, no framing. Projects are dealt
 * round-robin rather than in runs, so the grid reads as a mix, not a list.
 * Captions stay on as alt text. 16px in from the frame's rules, as the
 * carousels sit.
 */
export default function WorkGrid() {
  const decks = copy.work.projects.map((p) =>
    workMedia(p.slug).map((m, i) => ({ ...m, alt: p.captions[i] ?? p.title })),
  );
  const tiles = Array.from({ length: Math.max(0, ...decks.map((d) => d.length)) }, (_, i) =>
    decks.flatMap((d) => (d[i] ? [d[i]] : [])),
  ).flat();

  return (
    <main className="grid grid-cols-1 gap-4 px-4 py-24 sm:grid-cols-2 xl:grid-cols-3">
      {tiles.map((t) =>
        t.kind === "video" ? (
          <CardVideo key={t.src} src={t.src} className={TILE} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- static exports into a fixed slot, as in Filmstrip
          <img key={t.src} src={t.src} alt={t.alt} loading="lazy" decoding="async" className={TILE} />
        ),
      )}
    </main>
  );
}

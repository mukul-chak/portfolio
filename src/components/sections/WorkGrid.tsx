import WorkGridView from "@/components/sections/WorkGridView";
import { workMedia } from "@/content/workMedia";
import { copy } from "@/content/copy";

/**
 * Every piece of work on one page: no text, no framing. Projects are dealt
 * round-robin rather than in runs, so the grid reads as a mix, not a list.
 * Captions stay on as alt text. 16px in from the frame's rules, as the
 * carousels sit. The view lets the visitor pick 3 or 2 across.
 */
export default function WorkGrid() {
  const decks = copy.work.projects.map((p) =>
    workMedia(p.slug).map((m, i) => ({ ...m, alt: p.captions[i] ?? p.title })),
  );
  const tiles = Array.from({ length: Math.max(0, ...decks.map((d) => d.length)) }, (_, i) =>
    decks.flatMap((d) => (d[i] ? [d[i]] : [])),
  ).flat();

  return <WorkGridView tiles={tiles.map((t) => ({ src: t.src, kind: t.kind, alt: t.alt }))} />;
}

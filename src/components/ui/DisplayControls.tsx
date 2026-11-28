"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import ThemeToggle from "@/components/ui/ThemeToggle";
import ViewToggle, { GridIcon, ListIcon } from "@/components/ui/ViewToggle";
import { useHotkey } from "@/lib/useHotkey";
import { GRID_PATH } from "@/lib/routes";
import { copy } from "@/content/copy";

/**
 * View and theme. From md, two pills stacked in the corner. Below md, five
 * 40px targets in a row covered too much of a phone screen, so it's one
 * button showing the current view, opening both pills in a popover.
 *
 * G swaps the views; Esc leaves the grid. Both live here, mounted once,
 * rather than in the pills, which render twice while the popover is open.
 */
export default function DisplayControls() {
  const router = useRouter();
  const pathname = usePathname();
  const onGrid = pathname === GRID_PATH;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useHotkey("g", () => router.push(onGrid ? "/" : GRID_PATH));

  // A view change navigates, which closes the popover; a theme change
  // doesn't, so each theme can be tried in turn.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (open) setOpen(false);
      else if (onGrid) router.push("/");
    }
    function onPointerDown(e: PointerEvent) {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    if (open) document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open, onGrid, router]);

  const Current = onGrid ? GridIcon : ListIcon;

  return (
    <>
      <div className="hidden flex-col items-center gap-2 md:flex">
        <ViewToggle />
        <ThemeToggle />
      </div>

      <div ref={rootRef} className="relative md:hidden">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={copy.a11y.displaySettings}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-bg-weak-50 text-text-strong-950"
        >
          <Current />
        </button>
        {open && (
          <div className="absolute bottom-full right-0 mb-2 grid grid-cols-[auto_auto] items-center gap-x-4 gap-y-2 rounded-[2px] bg-background py-2 pl-4 pr-2 shadow-regular-md inset-ring-1 inset-ring-stroke-soft-200">
            <span className="text-[15px] text-text-sub-600">{copy.display.view}</span>
            <div className="justify-self-end">
              <ViewToggle />
            </div>
            <span className="text-[15px] text-text-sub-600">{copy.display.theme}</span>
            <ThemeToggle />
          </div>
        )}
      </div>
    </>
  );
}

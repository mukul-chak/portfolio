"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GRID_PATH } from "@/lib/routes";
import { copy } from "@/content/copy";

export function ListIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <path d="M2 3.5h10M2 7h10M2 10.5h10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function GridIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
      <rect x="1.5" y="1.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <rect x="8" y="1.5" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <rect x="1.5" y="8" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
      <rect x="8" y="8" width="4.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

const OPTIONS = [
  { href: "/", label: copy.a11y.viewList, Icon: ListIcon },
  { href: GRID_PATH, label: copy.a11y.viewGrid, Icon: GridIcon },
] as const;

/** List (the page) or grid (every piece of work, nothing else). Built like ThemeToggle. */
export default function ViewToggle() {
  const onGrid = usePathname() === GRID_PATH;

  return (
    <nav className="flex flex-row items-center gap-0.5 rounded-full bg-bg-weak-50 p-1 md:flex-col">
      {OPTIONS.map(({ href, label, Icon }) => {
        const active = (href === GRID_PATH) === onGrid;
        return (
          <Link
            key={href}
            href={href}
            aria-label={label}
            aria-current={active ? "page" : undefined}
            className={[
              "flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-100 md:h-7 md:w-7",
              active
                ? "bg-bg-white-0 text-text-strong-950 shadow-xs"
                : "text-text-soft-400 hover:text-text-sub-600",
            ].join(" ")}
          >
            <Icon />
          </Link>
        );
      })}
    </nav>
  );
}

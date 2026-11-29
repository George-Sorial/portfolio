"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type Filter = "all" | "software" | "hardware";

const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "software", label: "Software" },
  { value: "hardware", label: "Hardware" },
];

const isFilter = (v: string | null): v is Filter => v === "all" || v === "software" || v === "hardware";

function readFilter(): Filter {
  const v = new URLSearchParams(window.location.search).get("filter");
  return isFilter(v) ? v : "all";
}

/**
 * Filter tabs + grid. With "All" the featured project is the large block; with a filter it becomes an ordinary card in the grid. The cards are server-rendered children; filtering only
 * sets `data-filter` on the panel and CSS hides the other category, so the
 * full grid is in the static HTML. The choice is mirrored to ?filter=… without
 * a navigation, and restored on load / back-forward.
 */
export function FilterableWork({
  header,
  featured,
  children,
}: {
  header: React.ReactNode;
  featured: React.ReactNode;
  children: React.ReactNode;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const tabRefs = useRef<Record<Filter, HTMLButtonElement | null>>({ all: null, software: null, hardware: null });

  useEffect(() => {
    // Sync from the URL after hydration (static HTML always starts at "all").
    const sync = () => setFilter(readFilter());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const select = useCallback((next: Filter, focus = false) => {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete("filter");
    else url.searchParams.set("filter", next);
    window.history.replaceState(window.history.state, "", url);
    if (focus) tabRefs.current[next]?.focus();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = FILTERS.findIndex((f) => f.value === filter);
    let j: number | null = null;
    if (e.key === "ArrowRight") j = (i + 1) % FILTERS.length;
    else if (e.key === "ArrowLeft") j = (i - 1 + FILTERS.length) % FILTERS.length;
    else if (e.key === "Home") j = 0;
    else if (e.key === "End") j = FILTERS.length - 1;
    if (j === null) return;
    e.preventDefault();
    select(FILTERS[j].value, true);
  };

  return (
    <>
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        {header}
        <div role="tablist" aria-label="Filter projects" className="flex gap-7 border-b border-rule" onKeyDown={onKeyDown}>
          {FILTERS.map((f) => {
            const active = f.value === filter;
            return (
              <button
                key={f.value}
                ref={(el) => {
                  tabRefs.current[f.value] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${f.value}`}
                aria-selected={active}
                aria-controls="project-grid"
                tabIndex={active ? 0 : -1}
                onClick={() => select(f.value)}
                className={cn(
                  "-mb-px h-12 border-b-2 text-[15px] font-medium transition-colors duration-200 ease-out",
                  active
                    ? "border-gold-700 text-navy-900"
                    : "border-transparent text-ink-subtle hover:text-navy-900",
                )}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {filter === "all" && <div className="mt-12">{featured}</div>}

      <div
        id="project-grid"
        role="tabpanel"
        aria-labelledby={`tab-${filter}`}
        data-filter={filter}
        className={cn("grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3", filter === "all" ? "mt-16" : "mt-12")}
      >
        {children}
      </div>
    </>
  );
}

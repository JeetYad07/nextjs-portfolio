"use client";

import { useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
import type { BuiltItem } from "@/lib/site";
import { nextSort, sortRows, type SortDir, type SortState } from "@/lib/sort";

type Key = "project" | "company" | "result";

const columns: { key: Key; label: string; defaultDir: SortDir; describe: Record<SortDir, string> }[] = [
  { key: "project", label: "Project", defaultDir: "asc", describe: { asc: "A to Z", desc: "Z to A" } },
  { key: "company", label: "Company", defaultDir: "asc", describe: { asc: "A to Z", desc: "Z to A" } },
  {
    key: "result",
    label: "Result",
    defaultDir: "desc",
    describe: { desc: "largest measured impact first", asc: "smallest measured impact first" },
  },
];

function valueOf(row: BuiltItem, key: Key) {
  return key === "result" ? row.metric : row[key];
}

/**
 * The hero: a small version of the data tables I build at work.
 * - Sortable columns with aria-sort, keyboard-operable header buttons and a
 *   live region that announces the new order.
 * - Column pinning: the project column stays put when the table scrolls
 *   sideways on narrow screens.
 * - Rows animate to their new position with the View Transitions API, where
 *   supported and when the visitor hasn't asked for reduced motion.
 */
export function BuiltTable({ rows }: { rows: readonly BuiltItem[] }) {
  const [sort, setSort] = useState<SortState<Key> | null>(null);
  const sorted = sortRows(rows, sort, valueOf);
  const sortedColumn = columns.find((c) => c.key === sort?.key);

  function sortBy(key: Key, defaultDir: SortDir) {
    const next = nextSort(sort, key, defaultDir);
    const doc = document as Document & {
      startViewTransition?: (update: () => void) => unknown;
    };
    const reduceMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (typeof doc.startViewTransition !== "function" || reduceMotion) {
      setSort(next);
      return;
    }
    doc.startViewTransition(() => flushSync(() => setSort(next)));
  }

  return (
    <div>
      <div className="overflow-x-auto rounded-md border border-rule bg-surface">
        <table className="data-table type-data min-w-[720px] text-[15px]">
          <caption className="sr-only">
            Things I&apos;ve built. Column headers are buttons that sort the table.
          </caption>
          <thead>
            <tr>
              {columns.map((col, i) => {
                const active = sort?.key === col.key;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : "none"}
                    data-sorted={active || undefined}
                    className={i === 0 ? "pinned w-[26%]" : col.key === "company" ? "w-[17%]" : undefined}
                  >
                    <button
                      type="button"
                      onClick={() => sortBy(col.key, col.defaultDir)}
                      className={`-mx-1 inline-flex items-center gap-1.5 rounded px-1 py-0.5 hover:text-ink ${
                        active ? "text-ink" : ""
                      }`}
                    >
                      {col.label}
                      <SortGlyph dir={active ? sort.dir : null} />
                    </button>
                  </th>
                );
              })}
              <th scope="col">
                <span className="inline-block py-0.5">Stack</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={row.id} style={{ viewTransitionName: `built-${row.id}` } as CSSProperties}>
                <th
                  scope="row"
                  className="pinned font-semibold"
                  data-sorted={sort?.key === "project" || undefined}
                >
                  {row.project}
                </th>
                <td data-sorted={sort?.key === "company" || undefined}>{row.company}</td>
                <td data-sorted={sort?.key === "result" || undefined}>{row.result}</td>
                <td className="text-graphite">{row.stack}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-sm text-graphite">
        Click a column to sort it. On a narrow screen the table scrolls sideways
        and the project column stays pinned.
      </p>
      <p aria-live="polite" className="sr-only">
        {sort && sortedColumn ? `Sorted by ${sortedColumn.label}, ${sortedColumn.describe[sort.dir]}.` : ""}
      </p>
    </div>
  );
}

function SortGlyph({ dir }: { dir: SortDir | null }) {
  return (
    <svg width="9" height="12" viewBox="0 0 9 12" aria-hidden="true" className="shrink-0">
      <path
        d="M4.5 0 9 5H0z"
        fill={dir === "asc" ? "var(--ultramarine)" : "currentColor"}
        opacity={dir === "asc" ? 1 : 0.35}
      />
      <path
        d="M4.5 12 0 7h9z"
        fill={dir === "desc" ? "var(--ultramarine)" : "currentColor"}
        opacity={dir === "desc" ? 1 : 0.35}
      />
    </svg>
  );
}

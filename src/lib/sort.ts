export type SortDir = "asc" | "desc";

export interface SortState<K extends string> {
  key: K;
  dir: SortDir;
}

/**
 * Sorts a copy of `rows` by one column.
 * Text compares with the locale's rules (so "é" sorts like "e"); numbers
 * compare numerically; null/undefined always go last, whatever the direction.
 * Ties keep their original order (Array.prototype.sort is stable).
 */
export function sortRows<T, K extends string>(
  rows: readonly T[],
  sort: SortState<K> | null,
  getValue: (row: T, key: K) => string | number | null | undefined,
): T[] {
  const copy = [...rows];
  if (!sort) return copy;
  const factor = sort.dir === "asc" ? 1 : -1;

  return copy.sort((a, b) => {
    const va = getValue(a, sort.key);
    const vb = getValue(b, sort.key);
    if (va == null && vb == null) return 0;
    if (va == null) return 1;
    if (vb == null) return -1;
    const cmp =
      typeof va === "number" && typeof vb === "number"
        ? va - vb
        : String(va).localeCompare(String(vb), "en", { sensitivity: "base" });
    return cmp * factor;
  });
}

/** Clicking the active column flips direction; a new column starts at its default. */
export function nextSort<K extends string>(
  current: SortState<K> | null,
  key: K,
  defaultDir: SortDir = "asc",
): SortState<K> {
  if (current?.key === key) {
    return { key, dir: current.dir === "asc" ? "desc" : "asc" };
  }
  return { key, dir: defaultDir };
}

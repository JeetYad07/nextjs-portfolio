import { nextSort, sortRows } from "@/lib/sort";

type Row = { name: string; score: number | null };
const rows: Row[] = [
  { name: "beta", score: 60 },
  { name: "Alpha", score: null },
  { name: "gamma", score: 90 },
  { name: "Éclair", score: 80 },
];
const get = (r: Row, key: "name" | "score") => r[key];

describe("sortRows", () => {
  it("returns the original order (as a copy) when there's no sort", () => {
    const out = sortRows(rows, null, get);
    expect(out).toEqual(rows);
    expect(out).not.toBe(rows);
  });

  it("sorts text case- and accent-insensitively", () => {
    expect(sortRows(rows, { key: "name", dir: "asc" }, get).map((r) => r.name)).toEqual([
      "Alpha",
      "beta",
      "Éclair",
      "gamma",
    ]);
  });

  it("sorts numbers numerically and always puts nulls last", () => {
    expect(sortRows(rows, { key: "score", dir: "desc" }, get).map((r) => r.score)).toEqual([
      90, 80, 60, null,
    ]);
    expect(sortRows(rows, { key: "score", dir: "asc" }, get).map((r) => r.score)).toEqual([
      60, 80, 90, null,
    ]);
  });
});

describe("nextSort", () => {
  it("starts a new column at its default direction, then flips", () => {
    const first = nextSort(null, "score", "desc");
    expect(first).toEqual({ key: "score", dir: "desc" });
    expect(nextSort(first, "score", "desc")).toEqual({ key: "score", dir: "asc" });
    expect(nextSort(first, "name")).toEqual({ key: "name", dir: "asc" });
  });
});

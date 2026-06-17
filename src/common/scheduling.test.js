import { intervalsOverlap, findConflict, toDateTime } from "./scheduling";

const d = (s) => new Date(s);

describe("intervalsOverlap", () => {
  test("detects overlapping intervals", () => {
    expect(
      intervalsOverlap(d("2025-01-01T09:00"), d("2025-01-01T10:00"), d("2025-01-01T09:30"), d("2025-01-01T10:30"))
    ).toBe(true);
  });

  test("disjoint intervals do not overlap", () => {
    expect(
      intervalsOverlap(d("2025-01-01T09:00"), d("2025-01-01T10:00"), d("2025-01-01T10:30"), d("2025-01-01T11:00"))
    ).toBe(false);
  });

  test("back-to-back intervals do not overlap", () => {
    expect(
      intervalsOverlap(d("2025-01-01T09:00"), d("2025-01-01T10:00"), d("2025-01-01T10:00"), d("2025-01-01T11:00"))
    ).toBe(false);
  });
});

describe("findConflict", () => {
  const existing = [
    { startTime: "2025-01-01T09:00", endTime: "2025-01-01T10:00" },
    { startTime: "2025-01-01T14:00", endTime: "2025-01-01T15:00" },
  ];

  test("returns the clashing meeting", () => {
    const candidate = { start: toDateTime("2025-01-01", "09:30"), end: toDateTime("2025-01-01", "10:30") };
    expect(findConflict(candidate, existing)).toBe(existing[0]);
  });

  test("returns null when the slot is free", () => {
    const candidate = { start: toDateTime("2025-01-01", "11:00"), end: toDateTime("2025-01-01", "12:00") };
    expect(findConflict(candidate, existing)).toBeNull();
  });

  test("ignores meetings with unparseable times", () => {
    const candidate = { start: toDateTime("2025-01-01", "09:30"), end: toDateTime("2025-01-01", "10:30") };
    expect(findConflict(candidate, [{ startTime: "nope", endTime: "nope" }])).toBeNull();
  });

  test("handles an empty existing list", () => {
    const candidate = { start: toDateTime("2025-01-01", "09:30"), end: toDateTime("2025-01-01", "10:30") };
    expect(findConflict(candidate)).toBeNull();
  });
});

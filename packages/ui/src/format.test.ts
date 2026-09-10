import { describe, expect, it } from "vitest";
import { formatDate, formatDateTime, formatSalary } from "./format";

describe("formatSalary", () => {
  it.each([
    [9200, 11600, "9 200–11 600 zł"],
    [5000, null, "od 5 000 zł"],
    [null, 8000, "do 8 000 zł"],
    [7000, 7000, "7 000 zł"],
    [null, null, "Wynagrodzenie do uzgodnienia"],
  ])("formats %s and %s", (min, max, expected) => {
    expect(formatSalary(min, max).replace(/\s/g, " ")).toBe(expected);
  });
});

describe("formatDate", () => {
  it("uses Polish time", () => {
    expect(formatDate("2026-11-30T23:30:00Z")).toBe("1 gru 2026");
  });

  it("returns the fallback for missing values", () => {
    expect(formatDate(null)).toBe("—");
    expect(formatDate("", "nigdy")).toBe("nigdy");
  });

  it("includes the time when asked", () => {
    expect(formatDateTime("2026-09-03T08:12:00Z")).toBe("3 wrz 2026, 10:12");
  });
});

import { describe, expect, it } from "vitest";
import { dataDay, seedDate, seedTime } from "./seed-time";

const day = dataDay(new Date("2026-12-03T15:42:00Z"));

describe("seed time", () => {
  it("starts day D at midnight UTC", () => {
    expect(day.toISOString()).toBe("2026-12-03T00:00:00.000Z");
  });

  it("resolves times relative to day D", () => {
    expect(seedTime("D-18T10:15", day)).toBe("2026-11-15T10:15:00.000Z");
    expect(seedTime("D+12T10:15", day)).toBe("2026-12-15T10:15:00.000Z");
    expect(seedTime("D+0T08:00", day)).toBe("2026-12-03T08:00:00.000Z");
  });

  it("resolves day keys to dates", () => {
    expect(seedDate("D-1", day)).toBe("2026-12-02");
    expect(seedDate("D+0", day)).toBe("2026-12-03");
  });

  it("rejects values in another format", () => {
    expect(() => seedTime("2026-11-15T10:15", day)).toThrow("Nieprawidłowy czas");
  });
});

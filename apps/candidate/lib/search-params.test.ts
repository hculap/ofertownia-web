import { describe, expect, it } from "vitest";
import { parseId, parseSource, readOfferFilters } from "./search-params";

describe("readOfferFilters", () => {
  it("keeps known filters and trims text", () => {
    expect(readOfferFilters({ q: "  kurier ", city: "Łódź", category: "logistyka" })).toEqual({
      q: "kurier",
      city: "Łódź",
      category: "logistyka",
    });
  });

  it("drops empty values", () => {
    expect(readOfferFilters({ q: "", city: " ", category: "" })).toEqual({});
  });
});

describe("parseSource", () => {
  it.each([
    ["list", "list"],
    ["search", "search"],
    ["direct", "direct"],
    [undefined, "direct"],
    ["newsletter", "direct"],
  ])("maps %s to %s", (value, expected) => {
    expect(parseSource(value)).toBe(expected);
  });
});

describe("parseId", () => {
  it("accepts positive integers only", () => {
    expect(parseId("101")).toBe(101);
    expect(parseId("0")).toBeNull();
    expect(parseId("10a")).toBeNull();
    expect(parseId("-3")).toBeNull();
  });
});

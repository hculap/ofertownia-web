import { describe, expect, it } from "vitest";
import { splitParagraphs } from "./text";

describe("splitParagraphs", () => {
  it("splits on a blank line", () => {
    expect(splitParagraphs("Szukamy osoby.\n\nOferujemy umowę o pracę.")).toEqual(["Szukamy osoby.", "Oferujemy umowę o pracę."]);
  });

  it("handles Windows line endings from form posts", () => {
    expect(splitParagraphs("Szukamy osoby.\r\n\r\nOferujemy umowę o pracę.\r\n")).toEqual([
      "Szukamy osoby.",
      "Oferujemy umowę o pracę.",
    ]);
  });

  it("treats several blank lines and lines with spaces as one break", () => {
    expect(splitParagraphs("Pierwszy.\n \t\n\n\r\n  \nDrugi.")).toEqual(["Pierwszy.", "Drugi."]);
  });

  it("keeps single line breaks inside a paragraph", () => {
    expect(splitParagraphs("Wymagania:\n- C#\n- SQL")).toEqual(["Wymagania:\n- C#\n- SQL"]);
  });

  it("skips empty text and blank edges", () => {
    expect(splitParagraphs("")).toEqual([]);
    expect(splitParagraphs("\n\n  \n")).toEqual([]);
    expect(splitParagraphs("\n\nJedyny akapit.\n\n")).toEqual(["Jedyny akapit."]);
  });
});

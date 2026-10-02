import { describe, expect, it } from "vitest";
import { candidateStatusLabel } from "./application-status";

describe("candidateStatusLabel", () => {
  it.each([
    ["new", "Wysłana"],
    ["in_review", "W toku"],
    ["interview", "W toku"],
    ["offer", "W toku"],
    ["hired", "Zakończona: zatrudnienie"],
    ["rejected", "Zakończona: odrzucona"],
  ] as const)("shows %s as %s", (stage, label) => {
    expect(candidateStatusLabel(stage)).toBe(label);
  });
});

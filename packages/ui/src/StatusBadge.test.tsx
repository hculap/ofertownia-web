import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusBadge } from "./StatusBadge";

describe("StatusBadge", () => {
  it.each([
    ["draft", "Szkic"],
    ["published", "Opublikowane"],
    ["expired", "Wygasłe"],
    ["archived", "Archiwalne"],
  ] as const)("shows the Polish label for %s", (status, label) => {
    render(<StatusBadge status={status} />);

    expect(screen.getByText(label)).toBeInTheDocument();
  });

  it("announces the label as a status for screen readers", () => {
    const { container } = render(<StatusBadge status="expired" />);

    expect(container).toHaveTextContent("Status: Wygasłe");
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Counter } from "./Counter";

describe("Counter", () => {
  it("shows a label and a formatted number", () => {
    render(<Counter label="Wyświetlenia" value={2500} />);

    expect(screen.getByText("Wyświetlenia")).toBeInTheDocument();
    expect(screen.getByText(/^2\s500$/)).toBeInTheDocument();
  });

  it("shows zero", () => {
    const { container } = render(<Counter label="Nowe" value={0} />);

    expect(container).toHaveTextContent("Nowe0");
  });
});

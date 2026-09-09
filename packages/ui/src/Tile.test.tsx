import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Tile } from "./Tile";

describe("Tile", () => {
  it("is an article named by its heading", () => {
    render(
      <Tile title="Programista .NET" actions={<button type="button">Edytuj</button>}>
        <p>Warszawa</p>
      </Tile>,
    );

    const tile = screen.getByRole("article", { name: "Programista .NET" });
    expect(tile).toContainElement(screen.getByRole("heading", { level: 2, name: "Programista .NET" }));
    expect(tile).toContainElement(screen.getByRole("button", { name: "Edytuj" }));
  });

  it("uses the requested heading level", () => {
    render(<Tile title="Tester oprogramowania" headingLevel={3} />);

    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent("Tester oprogramowania");
  });
});

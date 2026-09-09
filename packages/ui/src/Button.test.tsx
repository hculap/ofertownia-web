import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button, buttonClassName } from "./Button";

describe("Button", () => {
  it("renders a non-submitting button by default", () => {
    render(<Button>Zapisz</Button>);

    expect(screen.getByRole("button", { name: "Zapisz" })).toHaveAttribute("type", "button");
  });

  it("is disabled and busy while pending", () => {
    render(
      <Button variant="primary" pending>
        Publikuj
      </Button>,
    );

    const button = screen.getByRole("button", { name: "Publikuj" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");
  });

  it("builds class names for links styled as buttons", () => {
    expect(buttonClassName({ variant: "primary", size: "sm" })).toBe("ui-button ui-button--primary ui-button--sm");
  });
});

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Field } from "./Field";

describe("Field", () => {
  it("connects the label with the control", () => {
    render(<Field label="Miasto" name="city">{(control) => <input {...control} />}</Field>);

    expect(screen.getByLabelText("Miasto")).toHaveAttribute("name", "city");
  });

  it("describes the control with the error message", () => {
    render(
      <Field label="Telefon" name="phone" error="Nieprawidłowy numer telefonu">
        {(control) => <input {...control} />}
      </Field>,
    );

    const input = screen.getByLabelText("Telefon");
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription("Nieprawidłowy numer telefonu");
  });

  it("marks required controls", () => {
    render(
      <Field label="Tytuł" name="title" required hint="Od 5 do 120 znaków.">
        {(control) => <input {...control} />}
      </Field>,
    );

    const input = screen.getByRole("textbox", { name: "Tytuł" });
    expect(input).toBeRequired();
    expect(input).toHaveAccessibleDescription("Od 5 do 120 znaków.");
  });

  it("puts a checkbox before its label", () => {
    render(
      <Field label="Zgoda na przyszłe rekrutacje" name="consentFuture" variant="checkbox">
        {(control) => <input type="checkbox" {...control} />}
      </Field>,
    );

    expect(screen.getByRole("checkbox", { name: "Zgoda na przyszłe rekrutacje" })).not.toBeChecked();
  });
});

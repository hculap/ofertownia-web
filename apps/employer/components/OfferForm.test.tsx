import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import type { OfferFormState } from "@/lib/offer-form";
import { OfferForm } from "./OfferForm";

const values = {
  title: "Programista .NET",
  description: "Opis stanowiska.",
  city: "Warszawa",
  category: "it",
  salaryMin: "9200",
  salaryMax: "11600",
};

describe("OfferForm", () => {
  it("fills the fields with the offer", () => {
    render(<OfferForm initialValues={values} action={async () => ({ status: "idle" })} submitLabel="Zapisz zmiany" cancelHref="/" />);

    expect(screen.getByRole("textbox", { name: "Tytuł" })).toHaveValue("Programista .NET");
    expect(screen.getByRole("combobox", { name: "Kategoria" })).toHaveValue("it");
    expect(screen.getByRole("group", { name: /Wynagrodzenie/ })).toBeInTheDocument();
  });

  it("shows errors next to the fields", async () => {
    const action = async (): Promise<OfferFormState> => ({
      status: "error",
      message: "Popraw zaznaczone pola.",
      fieldErrors: { salaryMax: ["Wynagrodzenie maksymalne nie może być niższe niż minimalne."] },
      values: { ...values, salaryMax: "5000" },
    });
    render(<OfferForm initialValues={values} action={action} submitLabel="Zapisz zmiany" cancelHref="/" />);

    await userEvent.setup().click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Popraw zaznaczone pola.");
    const salaryMax = screen.getByRole("textbox", { name: "Do" });
    expect(salaryMax).toBeInvalid();
    expect(salaryMax).toHaveAccessibleDescription("Wynagrodzenie maksymalne nie może być niższe niż minimalne.");
    expect(salaryMax).toHaveValue("5000");
  });
});

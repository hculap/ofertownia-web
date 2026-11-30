import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ProfileForm } from "./ProfileForm";
import { errorsFor, type ProfileFormState, type ProfileFormValues } from "./state";

const values: ProfileFormValues = {
  firstName: "Anna",
  lastName: "Przykładowa",
  email: "anna@example.test",
  phone: "+48600100200",
  city: "Gdańsk",
  headline: "Specjalistka ds. logistyki",
  experience: "",
  skills: "WMS, Excel",
  consentCurrentRecruitment: true,
  consentFutureRecruitment: false,
};

describe("ProfileForm", () => {
  it("shows API errors under the fields", async () => {
    const action = vi.fn(
      async (): Promise<ProfileFormState> => ({
        status: "error",
        message: "Popraw zaznaczone pola.",
        fieldErrors: { phone: ["Nieprawidłowy numer telefonu"], "skills[1]": ["Umiejętność może mieć najwyżej 40 znaków."] },
        values: { ...values, phone: "+48abc" },
      }),
    );
    render(<ProfileForm initialValues={values} action={action} />);

    await userEvent.setup().click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("Popraw zaznaczone pola.");
    const phone = screen.getByRole("textbox", { name: "Telefon" });
    expect(phone).toBeInvalid();
    expect(phone).toHaveAccessibleDescription(/Nieprawidłowy numer telefonu/);
    expect(phone).toHaveValue("+48abc");
    expect(screen.getByRole("textbox", { name: "Umiejętności" })).toHaveAccessibleDescription(
      /Umiejętność może mieć najwyżej 40 znaków\./,
    );
  });

  it("confirms a successful save", async () => {
    render(<ProfileForm initialValues={values} action={async () => ({ status: "saved", values })} />);

    await userEvent.setup().click(screen.getByRole("button", { name: "Zapisz zmiany" }));

    expect(await screen.findByRole("status")).toHaveTextContent("Zapisano zmiany.");
  });
});

describe("errorsFor", () => {
  it("collects errors of list items", () => {
    expect(errorsFor({ "skills[0]": ["a"], skills: ["b"], city: ["c"] }, "skills")).toEqual(["a", "b"]);
  });
});

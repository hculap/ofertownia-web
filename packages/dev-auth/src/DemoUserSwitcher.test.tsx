import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DemoUserSwitcher } from "./DemoUserSwitcher";

describe("DemoUserSwitcher", () => {
  it("shows the current user and posts to the route handler", () => {
    const { container } = render(
      <DemoUserSwitcher
        current="2002"
        options={[
          { value: "2001", label: "Kandydat 2001" },
          { value: "2002", label: "Kandydat 2002" },
        ]}
      />,
    );

    expect(screen.getByRole("combobox", { name: "Użytkownik demo" })).toHaveValue("2002");
    expect(container.querySelector("form")).toHaveAttribute("action", "/api/demo-user");
    expect(screen.getByRole("button", { name: "Przełącz" })).toHaveAttribute("type", "submit");
  });

  it("groups users by employer", () => {
    render(
      <DemoUserSwitcher
        label="Osoba"
        current="2:21"
        options={[
          { label: "Pracodawca 1", options: [{ value: "1:11", label: "Użytkownik 11" }] },
          { label: "Pracodawca 2", options: [{ value: "2:21", label: "Użytkownik 21" }] },
        ]}
      />,
    );

    const group = screen.getByRole("group", { name: "Pracodawca 2" });
    expect(within(group).getByRole("option", { name: "Użytkownik 21" })).toHaveProperty("selected", true);
  });
});

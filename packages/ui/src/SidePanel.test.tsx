import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { SidePanel } from "./SidePanel";

function PanelWithOpener() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Pokaż filtry
      </button>
      <SidePanel open={open} onClose={() => setOpen(false)} title="Filtry">
        <label>
          Miasto
          <input name="city" />
        </label>
        <button type="button">Zastosuj</button>
      </SidePanel>
    </>
  );
}

async function openPanel() {
  const user = userEvent.setup();
  render(<PanelWithOpener />);
  const opener = screen.getByRole("button", { name: "Pokaż filtry" });
  await user.click(opener);
  return { user, opener, panel: screen.getByRole("dialog", { name: "Filtry" }) };
}

describe("SidePanel", () => {
  it("moves focus into the panel when opened", async () => {
    const { panel } = await openPanel();

    expect(panel).toHaveAttribute("aria-modal", "true");
    expect(screen.getByRole("textbox", { name: "Miasto" })).toHaveFocus();
  });

  it("closes on Escape and returns focus to the opener", async () => {
    const { user, opener } = await openPanel();

    await user.keyboard("{Escape}");

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });

  it("keeps focus inside while tabbing", async () => {
    const { user } = await openPanel();
    const close = screen.getByRole("button", { name: "Zamknij panel" });
    const apply = screen.getByRole("button", { name: "Zastosuj" });

    await user.tab();
    expect(apply).toHaveFocus();

    await user.tab();
    expect(close).toHaveFocus();

    await user.tab({ shift: true });
    expect(apply).toHaveFocus();
  });

  it("closes with the close button", async () => {
    const { user, opener } = await openPanel();

    await user.click(screen.getByRole("button", { name: "Zamknij panel" }));

    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(opener).toHaveFocus();
  });
});

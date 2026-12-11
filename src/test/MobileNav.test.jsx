import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import MobileNav from "../components/MobileNav.jsx";

describe("MobileNav", () => {
  it("opens the menu, lists all sections and closes with Escape", async () => {
    const user = userEvent.setup();
    render(<MobileNav active="home" />);
    const button = screen.getByRole("button", { name: "Open menu" });
    expect(button).toHaveAttribute("aria-expanded", "false");

    await user.click(button);
    expect(screen.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Certifications" })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("link", { name: "Certifications" })).not.toBeInTheDocument();
  });
});

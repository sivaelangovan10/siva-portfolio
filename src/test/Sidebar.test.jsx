import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Sidebar from "../components/Sidebar.jsx";

describe("Sidebar", () => {
  it("renders every section link and marks the active one", () => {
    render(<Sidebar active="skills" />);
    const nav = screen.getByRole("navigation", { name: "Primary" });
    const links = within(nav).getAllByRole("link");
    // 8 sections plus the logo link
    expect(links).toHaveLength(9);
    expect(within(nav).getByRole("link", { name: "Skills" })).toHaveAttribute("aria-current", "location");
    expect(within(nav).getByRole("link", { name: "Home" })).not.toHaveAttribute("aria-current");
  });
});

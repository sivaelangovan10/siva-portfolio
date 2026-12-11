import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import CopyEmailButton from "../components/CopyEmailButton.jsx";

describe("CopyEmailButton", () => {
  it("is disabled while the email is a placeholder", () => {
    render(<CopyEmailButton email={null} />);
    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("copies the email and confirms", async () => {
    const user = userEvent.setup();
    render(<CopyEmailButton email="test@example.com" />);
    await user.click(screen.getByRole("button", { name: "Copy email" }));
    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument();
    expect(await navigator.clipboard.readText()).toBe("test@example.com");
  });
});

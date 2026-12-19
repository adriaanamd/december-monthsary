import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { RouterProvider } from "@tanstack/react-router";
import { createStoryTestRouter } from "../../test/storyRouter";

describe("not found page", () => {
  it("explains the missing page and links home", async () => {
    render(<RouterProvider router={createStoryTestRouter("/not-found")} />);

    expect(await screen.findByRole("heading", { name: "A missing page" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back home" })).toHaveAttribute("href", "/");
  });
});

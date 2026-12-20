import { describe, expect, it } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { RouterProvider } from "@tanstack/react-router";
import { poem01 } from "../../content/poems/poem01";
import { createStoryTestRouter } from "../../test/storyRouter";

describe("poem card", () => {
  it("links a chapter with its title, summary, and reading estimate", async () => {
    localStorage.setItem("monthsary.scrollUnlocked.v1", "true");
    localStorage.setItem("monthsary.poemsUnlocked.v1", "true");
    render(<RouterProvider router={createStoryTestRouter("/poems")} />);

    const card = await screen.findByTestId("poem-card-01");
    expect(card).toHaveAttribute("href", "/poems/01");
    expect(
      screen.getByRole("heading", { name: "The Museum of Unmanufactured Things" }),
    ).toBeInTheDocument();
    expect(screen.getByText(poem01.description)).toBeInTheDocument();
    expect(within(card).getByText(/\d+ min read/)).toBeInTheDocument();
  });
});

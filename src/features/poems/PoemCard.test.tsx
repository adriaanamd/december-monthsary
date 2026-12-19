import { describe, expect, it } from "vitest"
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { poem01 } from "../../content/poems/poem01"
import { PoemCard } from "./PoemCard"

describe("poem card", () => {
  it("links a chapter with its title, summary, and reading estimate", () => {
    render(
      <MemoryRouter>
        <PoemCard poem={poem01} />
      </MemoryRouter>,
    )

    expect(screen.getByTestId("poem-card-01")).toHaveAttribute("href", "/poems/01")
    expect(screen.getByRole("heading", { name: "Six Months of Memories" })).toBeInTheDocument()
    expect(screen.getByText(poem01.description)).toBeInTheDocument()
    expect(screen.getByText("Text forthcoming")).toBeInTheDocument()
  })
})

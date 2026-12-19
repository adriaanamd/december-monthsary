import { describe, expect, it } from "vitest";
import { poem01 } from "../../content/poems/poem01";
import { getPoemReadTime, getPoemThemeStyle, getPoemTitle } from "./poemPresentation";

describe("poem presentation", () => {
  it("uses the chapter title when a poem has no custom title", () => {
    expect(getPoemTitle(poem01)).toBe("Six Months of Memories");
    expect(getPoemTitle({ ...poem01, title: "Our Beginning" })).toBe("Our Beginning");
  });

  it("estimates reading time from all stanza lines", () => {
    const poem = {
      ...poem01,
      stanzas: [["word ".repeat(199)], ["one more word"]],
    };

    expect(getPoemReadTime(poem)).toBe("2 min read");
    expect(getPoemReadTime(poem01)).toBe("Text forthcoming");
  });

  it("exposes theme colors as scoped paper variables", () => {
    expect(getPoemThemeStyle("memory")).toEqual(
      expect.objectContaining({
        "--paper-base": "#2b1921",
        "--paper-ink": "#fff0e4",
        "--paper-accent": "#e7b48d",
      }),
    );
  });
});

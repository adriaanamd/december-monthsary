import { describe, expect, it } from "vitest";
import { poems } from "../../content/poems";
import { poem01 } from "../../content/poems/poem01";
import { poem05 } from "../../content/poems/poem05";
import { poem06 } from "../../content/poems/poem06";
import { getPoemReadTime, getPoemThemeStyle, getPoemTitle } from "./poemPresentation";

describe("poem presentation", () => {
  it("uses the chapter title when a poem has no custom title", () => {
    expect(getPoemTitle(poem01)).toBe("The Museum of Unmanufactured Things");
    expect(getPoemTitle({ ...poem01, title: "Our Beginning" })).toBe("Our Beginning");
  });

  it("stores four-line stanzas and five acts for poem five", () => {
    const stanzas = poems.flatMap((poem) =>
      poem.acts ? poem.acts.flatMap((act) => act.stanzas) : poem.stanzas,
    );

    expect(stanzas).toHaveLength(160);
    expect(stanzas.every((stanza) => stanza.length === 4)).toBe(true);
    expect(poem05.acts?.map((act) => act.title)).toEqual([
      "The Accidents of Existence",
      "The Innocence of the Opening Pages",
      "The Privilege of Hindsight",
      "The Right to Rewrite History",
      "The Beginning, Once More",
    ]);
    expect(poem05.acts?.map((act) => act.stanzas.length)).toEqual([13, 13, 13, 13, 13]);
    expect(poem06.stanzas).toHaveLength(15);
  });

  it("estimates reading time from all stanza lines", () => {
    const poem = {
      ...poem01,
      stanzas: [["word ".repeat(199)], ["one more word"]],
    };

    expect(getPoemReadTime(poem)).toBe("2 min read");
    expect(getPoemReadTime(poem01)).toMatch(/^\d+ min read$/);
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

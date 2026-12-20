import type { CSSProperties } from "react";
import type { Poem } from "../../content/poems/types";

const themes = {
  memory: {
    base: "#2b1921",
    surface: "#3a232b",
    ink: "#fff0e4",
    accent: "#e7b48d",
    edge: "#a07965",
    pattern: "radial-gradient(ellipse at 50% 10%, rgba(198,107,61,0.16), transparent 75%)",
  },
  longing: {
    base: "#241d18",
    surface: "#332820",
    ink: "#e8dcc7",
    accent: "#d4a36a",
    edge: "#9a7452",
    pattern:
      "repeating-linear-gradient(90deg, transparent 0 9.8%, rgba(192,142,58,0.08) 10%, transparent 10.2% 20%), radial-gradient(ellipse at top, rgba(176,139,110,0.2), transparent 70%)",
  },
  love: {
    base: "#e4cfc5",
    surface: "#ebd9cf",
    ink: "#35221c",
    accent: "#8f3d2b",
    edge: "#b08b6e",
    pattern:
      "radial-gradient(ellipse at 50% 10%, rgba(232,220,199,0.7), rgba(212,184,149,0.35) 80%)",
  },
  marriage: {
    base: "#e8dcc7",
    surface: "#eee3cf",
    ink: "#2d261b",
    accent: "#855a23",
    edge: "#b08b6e",
    pattern:
      "radial-gradient(ellipse at 50% 15%, rgba(232,220,199,0.9), rgba(212,184,149,0.55) 86%)",
  },
  time: {
    base: "#d4b895",
    surface: "#dfcab0",
    ink: "#2c2217",
    accent: "#73441f",
    edge: "#8f6b47",
    pattern:
      "repeating-linear-gradient(0deg, transparent 0 5px, rgba(115,68,31,0.04) 6px 7px), linear-gradient(180deg, #dcc4a4, #cda97e)",
  },
  gold: {
    base: "#1c2119",
    surface: "#262c21",
    ink: "#e8dcc7",
    accent: "#c08e3a",
    edge: "#8b7548",
    pattern: "radial-gradient(ellipse at top, rgba(192,142,58,0.18), transparent 70%)",
  },
} satisfies Record<
  Poem["theme"],
  { base: string; surface: string; ink: string; accent: string; edge: string; pattern: string }
>;

export function getPoemTitle(poem: Poem) {
  return poem.title || poem.themeTitle;
}

export function getPoemReadTime(poem: Poem) {
  const stanzas = poem.acts?.flatMap((act) => act.stanzas) ?? poem.stanzas;
  const words = stanzas.flat().join(" ").trim().match(/\S+/g)?.length ?? 0;
  return words ? `${Math.ceil(words / 200)} min read` : "Text forthcoming";
}

export function getPoemThemeStyle(theme: Poem["theme"]) {
  const { base, surface, ink, accent, edge, pattern } = themes[theme];
  return {
    "--paper-base": base,
    "--paper-surface": surface,
    "--paper-ink": ink,
    "--paper-accent": accent,
    "--paper-edge": edge,
    "--paper-pattern": pattern,
  } as CSSProperties;
}

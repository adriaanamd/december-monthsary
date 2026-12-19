import type { CSSProperties } from "react";
import type { Poem } from "../../content/poems/types";

const themes = {
  memory: {
    base: "#2b1921",
    surface: "#442b31",
    ink: "#fff0e4",
    accent: "#e7b48d",
    edge: "#a07965",
    pattern: "radial-gradient(ellipse at 50% 10%,#55343a,transparent 75%)",
  },
  longing: {
    base: "#291917",
    surface: "#3e2922",
    ink: "#fff1dc",
    accent: "#edc88f",
    edge: "#aa8056",
    pattern:
      "repeating-linear-gradient(90deg,transparent 0 9.8%,#d9ae7720 10%,transparent 10.2% 20%),radial-gradient(ellipse at top,#58382c,transparent 70%)",
  },
  love: {
    base: "#f5e4e4",
    surface: "#f9ece9",
    ink: "#472737",
    accent: "#783d57",
    edge: "#a47182",
    pattern: "radial-gradient(ellipse at 50% 10%,#fff9ed,#efdcde 78%)",
  },
  marriage: {
    base: "#fbf3e2",
    surface: "#fff8e9",
    ink: "#433222",
    accent: "#795524",
    edge: "#ae8950",
    pattern: "radial-gradient(ellipse at 50% 15%,#fffdf6,#f1e4cd 86%)",
  },
  time: {
    base: "#e8d5b7",
    surface: "#f3e4ce",
    ink: "#413122",
    accent: "#734621",
    edge: "#936e48",
    pattern:
      "repeating-linear-gradient(0deg,transparent 0 5px,#6d451e0d 6px 7px),linear-gradient(180deg,#e8d9c6,#e6c59c)",
  },
  gold: {
    base: "#151217",
    surface: "#252019",
    ink: "#fff0d9",
    accent: "#edc37e",
    edge: "#ac8750",
    pattern: "radial-gradient(ellipse at top,#382c21,transparent 70%)",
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

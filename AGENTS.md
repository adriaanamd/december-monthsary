# Engineering and CI Rules

These rules apply to every change in this repository.

## Quality gates

- Inspect package scripts, CI workflows, and relevant project code before changing implementation.
- Run the local checks that match each affected workflow after code, test, configuration, dependency, or workflow changes.
- Keep required checks intact. Never weaken assertions, skip tests, or disable lint, typecheck, or build steps to obtain a green result.
- Report the exact local and remote verification state. Do not claim a check passed without fresh output.
- Keep tests deterministic across time zones, locales, calendars, and clean checkouts.

## Change discipline

- Preserve unrelated work in dirty worktrees and stage only files for the current task.
- Prefer small, reversible changes. Do not rewrite history, force-push, or delete user data.
- Organize commits around coherent, reviewable changes.

## Project structure

- `src/routes/` contains TanStack Start file routes.
- `src/components/` contains reusable page and layout components.
- `src/content/` contains letter, image, and poem data.
- `src/styles/` contains theme, base, and animation styles imported by `src/index.css`.
- `src/index.css` is the Tailwind CSS entrypoint; keep custom styling split into focused modules.

## Styling and code quality

- Use Tailwind CSS v4 utilities in JSX. Put reusable tokens, global base styles, and keyframes in focused files under `src/styles/`.
- Keep CSS imports first in `src/index.css`.
- Put global element defaults in Tailwind's `@layer base` so utilities can override them.
- Keep TypeScript strict, components focused, and exported page components default-exported where the routing convention expects it.
- Ensure JSX tags are closed and braces are balanced.

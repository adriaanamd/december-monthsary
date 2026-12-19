import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { routeTree } from "../routeTree.gen";

export function createStoryTestRouter(initialPath: string) {
  const history = createMemoryHistory({ initialEntries: [initialPath] });

  return createRouter({ routeTree, history, scrollRestoration: false });
}

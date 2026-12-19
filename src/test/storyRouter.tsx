import {
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
} from "@tanstack/react-router"
import Home from "../Home"
import { NotFoundPage } from "../components/layout/NotFoundPage"
import { ProtectedRouteLayout } from "../features/access/ProtectedRouteLayout"
import { PoemPage } from "../features/poems/PoemPage"
import { PoetryCollection } from "../features/poems/PoetryCollection"
import { poems } from "../content/poems"
import { UnlockProvider } from "../unlock"

export function createStoryTestRouter(initialPath: string) {
  const rootRoute = createRootRoute({
    component: () => (
      <UnlockProvider>
        <Outlet />
      </UnlockProvider>
    ),
  })

  const homeRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/",
    component: Home,
  })

  const notFoundRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: "/not-found",
    component: NotFoundPage,
  })

  const protectedRoute = createRoute({
    getParentRoute: () => rootRoute,
    id: "protected",
    component: ProtectedRouteLayout,
  })

  const collectionRoute = createRoute({
    getParentRoute: () => protectedRoute,
    path: "/poems",
    component: PoetryCollection,
  })

  const poemRoute = createRoute({
    getParentRoute: () => protectedRoute,
    path: "/poems/$poemId",
    component: function TestPoemRoute() {
      const { poemId } = poemRoute.useParams()
      const poem = poems.find((chapter) => chapter.id === poemId) ?? poems[0]
      return <PoemPage poem={poem} />
    },
  })

  const routeTree = rootRoute.addChildren([
    homeRoute,
    notFoundRoute,
    protectedRoute.addChildren([collectionRoute, poemRoute]),
  ])
  const history = createMemoryHistory({ initialEntries: [initialPath] })

  return createRouter({ routeTree, history })
}

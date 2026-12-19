import { createBrowserRouter, RouterProvider } from "react-router"
import Home from "./Home"
import { poems } from "./content/poems"
import { AppLayout } from "./components/layout/AppLayout"
import { NotFoundPage } from "./components/layout/NotFoundPage"
import { ProtectedRoute } from "./unlock"

const router = createBrowserRouter([
  {
    Component: AppLayout,
    children: [
      { index: true, Component: Home },
      {
        Component: ProtectedRoute,
        children: [
          { path: "poems", lazy: async () => ({ Component: (await import("./Poetry")).PoetryCollection }) },
          ...poems.map((poem) => ({
            path: poem.slug,
            lazy: async () => {
              const { PoemPage } = await import("./Poetry")
              return { Component: () => <PoemPage poem={poem} /> }
            },
          })),
        ],
      },
      { path: "404", Component: NotFoundPage },
      { path: "*", Component: NotFoundPage },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}

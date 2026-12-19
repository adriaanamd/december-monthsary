import type { ReactNode } from "react";
import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AppFooter } from "../components/layout/AppFooter";
import { NotFoundPage } from "../components/layout/NotFoundPage";
import { PageTransition } from "../components/layout/PageTransition";
import { UnlockProvider } from "../unlock";
import "../index.css";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "theme-color", content: "#291820" },
      { title: "Six Months of Us" },
    ],
    links: [{ rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
  }),
  component: RootComponent,
  notFoundComponent: NotFoundPage,
});

function RootComponent() {
  return (
    <RootDocument>
      <UnlockProvider>
        <a
          href="#main"
          className="fixed top-2 left-2 z-50 -translate-y-[160%] bg-ivory px-4 py-3 text-sm font-semibold text-midnight focus:translate-y-0"
        >
          Skip to content
        </a>
        <PageTransition />
        <AppFooter />
      </UnlockProvider>
    </RootDocument>
  );
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

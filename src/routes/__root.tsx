import type { ReactNode } from "react";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { AppFooter } from "../components/layout/AppFooter";
import { NotFoundPage } from "../components/layout/NotFoundPage";
import { PageTransition } from "../components/layout/PageTransition";
import { Snowfall, SnowfallProvider } from "../components/layout/Snowfall";
import { UnlockProvider } from "../unlock";
import "../index.css";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "theme-color", content: "#1e2319" },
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
        <SnowfallProvider>
          <a
            href="#main"
            className="fixed top-3 left-3 z-50 -translate-y-[180%] rounded-full bg-sand px-5 py-2.5 text-sm font-semibold text-moss-deep shadow-lg transition-transform focus:translate-y-0"
          >
            Skip to content
          </a>
          <Snowfall />
          <PageTransition />
          <AppFooter />
        </SnowfallProvider>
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

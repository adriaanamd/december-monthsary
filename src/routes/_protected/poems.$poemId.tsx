import { createFileRoute, notFound } from "@tanstack/react-router";
import { poems } from "../../content/poems";
import { PoemPage } from "../../features/poems/PoemPage";
import { getPoemTitle } from "../../features/poems/poemPresentation";

export const Route = createFileRoute("/_protected/poems/$poemId")({
  loader: ({ params }) => {
    const poem = poems.find((chapter) => chapter.id === params.poemId);
    if (!poem) throw notFound();
    return { poem };
  },
  head: ({ loaderData }) => ({
    meta: loaderData ? [{ title: `${getPoemTitle(loaderData.poem)} · Six Months of Us` }] : [],
  }),
  component: PoemRoute,
});

function PoemRoute() {
  const { poem } = Route.useLoaderData();
  return <PoemPage poem={poem} />;
}

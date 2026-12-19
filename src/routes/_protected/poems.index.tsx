import { createFileRoute } from "@tanstack/react-router";
import { PoetryCollection } from "../../features/poems/PoetryCollection";

export const Route = createFileRoute("/_protected/poems/")({
  head: () => ({ meta: [{ title: "The Words Between Us · Six Months of Us" }] }),
  component: PoetryCollection,
});

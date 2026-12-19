import { createFileRoute } from "@tanstack/react-router";
import { ProtectedRouteLayout } from "../features/access/ProtectedRouteLayout";

export const Route = createFileRoute("/_protected")({
  component: ProtectedRouteLayout,
});

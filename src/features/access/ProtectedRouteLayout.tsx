import { useEffect } from "react";
import { Outlet, useNavigate } from "@tanstack/react-router";
import { useUnlock } from "../../unlock";

export function ProtectedRouteLayout() {
  const { phase } = useUnlock();
  const navigate = useNavigate();

  useEffect(() => {
    if (phase === "locked") {
      navigate({
        to: "/",
        hash: "letter",
        replace: true,
        state: { lockedRedirect: true },
      });
    }
  }, [phase, navigate]);

  if (phase !== "unlocked") {
    return (
      <main
        id="main"
        role="status"
        className="grid min-h-[60svh] place-items-center text-sm italic"
      >
        Checking access…
      </main>
    );
  }

  return <Outlet />;
}

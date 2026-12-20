import { useEffect } from "react";
import { Outlet, useNavigate } from "@tanstack/react-router";
import { useUnlock } from "../../unlock";

export function ProtectedRouteLayout() {
  const { phase, poemsUnlocked } = useUnlock();
  const navigate = useNavigate();

  useEffect(() => {
    if (phase !== "loading" && !poemsUnlocked) {
      navigate({
        to: "/",
        hash: "letter",
        replace: true,
        state: { lockedRedirect: true },
      });
    }
  }, [phase, poemsUnlocked, navigate]);

  if (phase !== "unlocked" || !poemsUnlocked) {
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

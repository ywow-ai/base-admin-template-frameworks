import { lazy } from "react";
import { createBrowserRouter } from "react-router";
import { routeResolver } from "@/utils/route-resolver";
import authRoutes from "@/routes/auth-routes";
import protectedRoutes from "@/routes/protected-routes";
import Fallback from "@/pages/other/fallback";
import NotFound from "@/pages/other/not-found";

export const routes = createBrowserRouter([
  ...routeResolver(authRoutes),
  {
    Component: lazy(() => import("@/layouts")),
    children: routeResolver(protectedRoutes),
    async loader() {
      await new Promise<void>((resolve) => {
        setTimeout(resolve, 1000);
      });
      // return redirect("/login");
      return null;
    },
    HydrateFallback: Fallback,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);

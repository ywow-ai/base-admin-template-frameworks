import { lazy } from "react";
import { createBrowserRouter, replace } from "react-router";
import { routeResolver } from "@/utils/route-resolver";
import authRoutes from "@/routes/auth-routes";
import protectedRoutes from "@/routes/protected-routes";
import Fallback from "@/pages/other/fallback";
import NotFound from "@/pages/other/not-found";
import { client } from "@/services/api";
import { authStore, type AuthState } from "@/stores/auth-store";

export const routes = createBrowserRouter([
  {
    children: routeResolver(authRoutes),
    loader: async () => {
      try {
        const response = await client.get<AuthState>("/api/me");
        if (response.data) {
          return replace("/");
        }
        return null;
      } catch (error) {}
    },
    HydrateFallback: Fallback,
  },
  {
    Component: lazy(() => import("@/layouts")),
    children: routeResolver(protectedRoutes),
    loader: async () => {
      try {
        const response = await client.get<AuthState>("/api/me");
        if (!response.data) {
          throw new Error("Unauthorized");
        }
        authStore.getState().setAuthData(response.data);
        return null;
      } catch (error) {
        return replace("/login");
      }
    },
    HydrateFallback: Fallback,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);

import type { RouteMap } from "@/utils/route-resolver";

const protectedRoutes: RouteMap = {
  "/": () => import("@/pages/dashboard"),
  "/settings": () => import("@/pages/settings"),
  "/users": () => import("@/pages/users"),
  "/users/:id": () => import("@/pages/users/show"),
  "/users/:id/edit": () => import("@/pages/users/edit"),
  "/users/:id/create": () => import("@/pages/users/create"),
};

export default protectedRoutes;

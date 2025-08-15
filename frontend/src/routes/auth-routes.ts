import type { RouteMap } from "@/utils/route-resolver";

const authRoutes: RouteMap = {
  "/login": () => import("@/pages/auth/login"),
  "/password-reset": () => import("@/pages/auth/password-reset"),
};

export default authRoutes;

/**
 * Route Resolver Utility
 * ======================
 *
 * This utility provides a simple way to define and lazy-load React components
 * for your application's routes using `react-router`.
 *
 * It converts a plain object of route paths and dynamic import functions into
 * an array of RouteObject suitable for `createBrowserRouter` or other
 * react-router v6 routing methods.
 *
 * Example Usage:
 * --------------
 *
 * import { createBrowserRouter } from "react-router";
 * import { routeResolver, type RouteMap } from "@/utils/route-resolver";
 *
 * const authRoutes: RouteMap = {
 *   "/login": () => import("@/pages/auth/login"),
 *   "/password-reset": () => import("@/pages/auth/password-reset"),
 * };
 *
 * const router = createBrowserRouter([
 *   ...routeResolver(authRoutes),
 *   { path: "*", Component: NotFound },
 * ]);
 *
 * -------------------------------------------------------------------------
 */

import { lazy } from "react";
import type { RouteObject } from "react-router";

/**
 * RouteMap
 * --------
 * A record object where keys are route paths (string) and values are functions
 * returning a promise that resolves to a React component (default export).
 */
export type RouteMap = Record<
  string,
  () => Promise<{ default: React.ComponentType<any> }>
>;

/**
 * RouteResolver
 * -------------
 * Type definition for the route resolver function.
 *
 * @param items - Record of route paths and dynamic import functions
 * @returns Array of `RouteObject` suitable for `createBrowserRouter`.
 */
export type RouteResolver = (items: RouteMap) => RouteObject[];

/**
 * routeResolver
 * -------------
 * Converts a record of paths and dynamic imports into lazy-loaded routes.
 *
 * @param items - Record of route paths and lazy import functions
 * @returns Array of `RouteObject` with `path` and lazy `Component`
 */
export const routeResolver: RouteResolver = (items) =>
  Object.entries(items).map(([path, factory]) => ({
    path,
    Component: lazy(factory),
  }));

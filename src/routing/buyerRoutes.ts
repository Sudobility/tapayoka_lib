/**
 * The shared route registry both Tapayoka buyer apps are built on.
 *
 * These are the routes the web app (`tapayoka_buyer_app`, react-router) and the
 * React Native app (`tapayoka_buyer_app_rn`, react-navigation) have in common —
 * names, path patterns and param shapes — in one place so the two cannot drift.
 * Each app binds its own navigator adapter to this registry; the shared UI
 * libraries (`@sudobility/tapayoka_buyer_ui` / `_rn`) navigate by route name
 * (`useNavigator().go('settings')`) without importing a navigation library.
 *
 * Framework-agnostic on purpose — this file imports no navigation library, so it
 * lives in tapayoka_lib (business logic) rather than either app. Only
 * cold-URL-safe destinations are registered (the tab roots and settings with an
 * optional section). The deep scan/order/payment screens take loaded objects as
 * params, so they are reached by navigating in-app (loaded data arrives as
 * props), never by a cold link.
 *
 * `scan` (connect to a device and place an order) is native-only — the web app
 * does not bind it — but it stays in the shared registry so the two cannot drift
 * on the names they do share. Mirrors `vendorRoutes`; moved here from
 * `tapayoka_buyer_app_rn/src/navigation/routes.ts` so both apps and both UI
 * libraries share one source.
 */
import { defineRoutes, route, type Navigator } from '@sudobility/routing';

export const buyerRoutes = defineRoutes({
  scan: route('/scan'),
  history: route('/history'),
  settings: route<{ section?: string }>('/settings/:section?'),
});

/** The shared route map, for an app extending or navigating it. */
export type BuyerRoutes = typeof buyerRoutes.routes;

/** The navigation contract the shared UI depends on, over the shared routes. */
export type BuyerNavigator = Navigator<BuyerRoutes>;

/**
 * The shared route registry both Tapayoka vendor apps are built on.
 *
 * These are the routes the web app (`tapayoka_vendor_app`, react-router) and the
 * React Native app (`tapayoka_vendor_app_rn`, react-navigation) have in common —
 * names, path patterns and param shapes — in one place so the two cannot drift.
 * Each app binds its own navigator adapter to this registry; the shared UI
 * libraries (`@sudobility/tapayoka_vendor_ui` / `_rn`) navigate by route name
 * (`useNavigator().go('settings')`) without importing a navigation library.
 *
 * Framework-agnostic on purpose — this file imports no navigation library, so it
 * lives in tapayoka_lib (business logic) rather than either app. Only
 * cold-URL-safe destinations are registered (the tab roots, the id-only device
 * detail, and settings with an optional section). The deep
 * location/model/offering/slot screens take loaded objects as params, so — as on
 * the web — they are reached by navigating in-app (loaded data arrives as
 * props), never by a cold link.
 *
 * Moved here from `tapayoka_vendor_app_rn/src/navigation/routes.ts` so both apps
 * and both UI libraries share one source, exactly as `sudojo_lib` owns
 * `sudojoRoutes`.
 */
import { defineRoutes, route, type Navigator } from '@sudobility/routing';

export const vendorRoutes = defineRoutes({
  devices: route('/devices'),
  deviceDetail: route<{ walletAddress: string }>('/device/:walletAddress'),
  locations: route('/locations'),
  models: route('/models'),
  orders: route('/orders'),
  settings: route<{ section?: string }>('/settings/:section?'),
});

/** The shared route map, for an app extending or navigating it. */
export type VendorRoutes = typeof vendorRoutes.routes;

/** The navigation contract the shared UI depends on, over the shared routes. */
export type VendorNavigator = Navigator<VendorRoutes>;

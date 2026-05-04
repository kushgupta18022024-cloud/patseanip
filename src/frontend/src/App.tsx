import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

// Lazy page imports
const HomePage = lazy(() => import("@/pages/Home"));
const AboutPage = lazy(() => import("@/pages/About"));
const TeamPage = lazy(() => import("@/pages/Team"));
const AwardsPage = lazy(() => import("@/pages/Awards"));
const TestimonialsPage = lazy(() => import("@/pages/Testimonials"));
const ContactPage = lazy(() => import("@/pages/Contact"));
const PaymentPage = lazy(() => import("@/pages/Payment"));
const ThankYouPage = lazy(() => import("@/pages/ThankYou"));
const ServiceDetailPage = lazy(() => import("@/pages/ServiceDetail"));
const DefenseDetailPage = lazy(() => import("@/pages/DefenseDetail"));
const TrademarkDetailPage = lazy(() => import("@/pages/TrademarkDetail"));

const LoadingFallback = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      <p className="text-muted-foreground text-sm">Loading…</p>
    </div>
  </div>
);

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<LoadingFallback />}>
      <Outlet />
    </Suspense>
  ),
});

// Static routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});
const teamRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/team",
  component: TeamPage,
});
const awardsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/awards",
  component: AwardsPage,
});
const testimonialsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/testimonials",
  component: TestimonialsPage,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});
const paymentRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/payment",
  component: PaymentPage,
});
const thankYouRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/thank-you",
  component: ThankYouPage,
});

// Patent service routes
const patentInvalidationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/patent-invalidation",
  component: ServiceDetailPage,
});
const freedomToOperateRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/freedom-to-operate",
  component: ServiceDetailPage,
});
const patentInfringementRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/patent-infringement",
  component: ServiceDetailPage,
});
const patentabilitySearchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/patentability-search",
  component: ServiceDetailPage,
});
const patentDraftingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/patent-drafting",
  component: ServiceDetailPage,
});
const patentFilingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/patent-filing",
  component: ServiceDetailPage,
});
const trademarkSearchServiceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/trademark-search",
  component: ServiceDetailPage,
});
const trademarkFilingServiceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/trademark-filing",
  component: ServiceDetailPage,
});
const officeActionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services/office-action-responses",
  component: ServiceDetailPage,
});

// Defense routes
const informalInvalidityRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/defense/informal-invalidity",
  component: DefenseDetailPage,
});
const interPartesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/defense/inter-partes-review",
  component: DefenseDetailPage,
});
const postGrantRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/defense/post-grant-review",
  component: DefenseDetailPage,
});
const exParteRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/defense/ex-parte-reexamination",
  component: DefenseDetailPage,
});
const courtRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/defense/court-proceedings",
  component: DefenseDetailPage,
});
const motionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/defense/motion-to-dismiss",
  component: DefenseDetailPage,
});

// Trademark routes
const trademarkSearchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/trademark/search",
  component: TrademarkDetailPage,
});
const trademarkFilingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/trademark/filing",
  component: TrademarkDetailPage,
});
const trademarkOfficeActionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/trademark/office-action",
  component: TrademarkDetailPage,
});
const trademarkRenewalRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/trademark/renewal",
  component: TrademarkDetailPage,
});
const trademarkWatchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/trademark/watch",
  component: TrademarkDetailPage,
});
const trademarkOppositionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/trademark/opposition",
  component: TrademarkDetailPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  teamRoute,
  awardsRoute,
  testimonialsRoute,
  contactRoute,
  paymentRoute,
  thankYouRoute,
  patentInvalidationRoute,
  freedomToOperateRoute,
  patentInfringementRoute,
  patentabilitySearchRoute,
  patentDraftingRoute,
  patentFilingRoute,
  trademarkSearchServiceRoute,
  trademarkFilingServiceRoute,
  officeActionRoute,
  informalInvalidityRoute,
  interPartesRoute,
  postGrantRoute,
  exParteRoute,
  courtRoute,
  motionRoute,
  trademarkSearchRoute,
  trademarkFilingRoute,
  trademarkOfficeActionRoute,
  trademarkRenewalRoute,
  trademarkWatchRoute,
  trademarkOppositionRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}

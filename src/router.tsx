import Index from "./pages/Index";
import LocationDetail from "./pages/LocationDetail";
import CheckIn from "./pages/CheckIn";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

export const routers = [
  {
    path: "/",
    name: "home",
    element: <Index />,
  },
  {
    path: "/location/:id",
    name: "location-detail",
    element: <LocationDetail />,
  },
  {
    path: "/checkin/:id",
    name: "checkin",
    element: <CheckIn />,
  },
  {
    path: "/profile",
    name: "profile",
    element: <Profile />,
  },
  /* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */
  {
    path: "*",
    name: "404",
    element: <NotFound />,
  },
];

declare global {
  interface Window {
    __routers__: typeof routers;
  }
}

window.__routers__ = routers;

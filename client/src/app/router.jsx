import { createBrowserRouter } from "react-router-dom";
import RootLayout from "./RootLayout";
import RootHydrateFallback from "./RootHydrateFallback";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    hydrateFallbackElement: <RootHydrateFallback />,
    children: [
      { index: true, lazy: () => import("../pages/Home.jsx") },
      { path: "about", lazy: () => import("../pages/About.jsx") },
      { path: "programs", lazy: () => import("../pages/Programs.jsx") },
      { path: "impact", lazy: () => import("../pages/Impact.jsx") },
      { path: "team", lazy: () => import("../pages/Team.jsx") },
      { path: "gallery", lazy: () => import("../pages/Gallery.jsx") },
      { path: "donate", lazy: () => import("../pages/Donate.jsx") },
      { path: "contact", lazy: () => import("../pages/Contact.jsx") },

      { path: "policies/privacy", lazy: () => import("../pages/policies/Privacy.jsx") },
      { path: "policies/terms", lazy: () => import("../pages/policies/Terms.jsx") },
      { path: "policies/disclaimer", lazy: () => import("../pages/policies/Disclaimer.jsx") },

      { path: "*", lazy: () => import("../pages/NotFound.jsx") },
    ],
  },
]);

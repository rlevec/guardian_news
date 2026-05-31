import { lazy } from "react";

import { createBrowserRouter, Navigate } from "react-router-dom";

import { routes } from "../routes";

const Home = lazy(() => import("../pages/HomePage"));
const Section = lazy(() => import("../pages/SectionPage"));
const Favs = lazy(() => import("../pages/FavsPage"));
const Article = lazy(() => import("../pages/ArticlePage"));
import Layout from "../components/LayoutComponent";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, 
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: routes?.client?.favorites,
        element: <Favs />,
      },
      {
        path: `${routes?.client?.section}/:section`,
        element: <Section />,
      },
      {
        path: `${routes?.client?.article}/:article`,
        element: <Article />,
      },
    ],
  },

{
  path: "/404",
  element: <div>404 Not Found</div>,
},
{
  path: "*",
  element: <Navigate to="/404" replace />,
}
])
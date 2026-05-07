import { createBrowserRouter } from "react-router-dom";
import {
  AboutPage,
  DetailRoute,
  GalleryRoute,
  NotFoundPage,
  RootRoute,
} from "./pages/RootRoute";

export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <RootRoute />,
    children: [
      { index: true, element: <GalleryRoute /> },
      { path: "pets/:petId", element: <DetailRoute /> },
      { path: "about", element: <AboutPage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

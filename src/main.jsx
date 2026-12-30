import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import Contact from "./components/pages/Contact/Contact.jsx";
import Cursor from "./components/Cursor/Cursor.jsx";
import PageTransition from "./components/PageTransition/PageTransition.jsx";
import "./index.css";

const router = createBrowserRouter([
  {
    element: <PageTransition />,
    children: [
      { path: "/", element: <App /> },
      { path: "/contact", element: <Contact /> },
    ],
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
    <Cursor />
  </StrictMode>,
);

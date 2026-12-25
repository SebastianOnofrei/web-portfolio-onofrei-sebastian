import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import App from "./App";
import Contact from "./components/pages/Contact/Contact.jsx";
import "./index.css";

const router = createBrowserRouter([
  { path: "/", Component: App },
  { path: "/contact", Component: Contact },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

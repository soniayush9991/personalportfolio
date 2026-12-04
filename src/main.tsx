import "@fontsource-variable/plus-jakarta-sans";
import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { routes } from "./lib/seo";

const container = document.getElementById("root")!;
const tree = (
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Hydrate only when the HTML we received was prerendered for this very path.
const path = window.location.pathname.replace(/(.)\/+$/, "$1");
const prerendered = container.dataset.route;
if (prerendered && prerendered === path && routes.includes(path)) hydrateRoot(container, tree);
else createRoot(container).render(tree);

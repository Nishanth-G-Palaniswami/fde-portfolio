import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "./styles/base.css";

const root = document.getElementById("root");
if (!root) throw new Error("index.html has no #root element");

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// The built page arrives already drawn (scripts/prerender.js); `npm run dev` starts empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

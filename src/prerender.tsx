import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";

/** The page as HTML. scripts/prerender.js writes it into the built index.html. */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

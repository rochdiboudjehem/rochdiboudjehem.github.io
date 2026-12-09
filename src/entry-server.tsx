// Build-time entry: renders the academic CV to static HTML (used by scripts/prerender.mjs).
import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { buildJsonLd } from "./cvHelpers";

export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>
  );
}

/** JSON-LD serialised for an inline <script> ("<" escaped so the data cannot close the tag). */
export function jsonLd(): string {
  return JSON.stringify(buildJsonLd(), null, 2).replace(/</g, "\\u003c");
}

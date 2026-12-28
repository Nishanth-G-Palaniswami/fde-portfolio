// Runs after `vite build`: draws the page once and writes it into dist/index.html.
// Search engines, link previews and visitors without scripts then get the full text
// at once, and React picks the page up from there.

import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAGE = path.join(ROOT, "dist", "index.html");
const TEMP = path.join(ROOT, "node_modules", ".prerender");
const EMPTY = '<div id="root"></div>';

try {
  await build({
    root: ROOT,
    logLevel: "warn",
    build: { ssr: "src/prerender.tsx", outDir: TEMP, emptyOutDir: true, copyPublicDir: false },
  });
  const { render } = await import(pathToFileURL(path.join(TEMP, "prerender.js")).href);
  const html = await readFile(PAGE, "utf8");
  if (html.split(EMPTY).length !== 2) {
    throw new Error(`dist/index.html must hold ${EMPTY} exactly once`);
  }
  // A function, so "$" in the page's text is not read as a replacement pattern.
  await writeFile(
    PAGE,
    html.replace(EMPTY, () => `<div id="root">${render()}</div>`),
  );
  console.log("prerendered dist/index.html");
} finally {
  await rm(TEMP, { recursive: true, force: true });
}

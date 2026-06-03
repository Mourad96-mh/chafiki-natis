import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const distHtml = path.resolve("dist/index.html");
const serverEntry = pathToFileURL(
  path.resolve("dist-server/entry-server.js")
).href;

// 1. Charge la fonction de rendu issue du build SSR
const { render } = await import(serverEntry);
const appHtml = render();

// 2. Injecte le markup dans le conteneur racine
const template = await readFile(distHtml, "utf8");
const marker = '<div id="root"></div>';
if (!template.includes(marker)) {
  throw new Error(`Marqueur "${marker}" introuvable dans dist/index.html`);
}
const output = template.replace(marker, `<div id="root">${appHtml}</div>`);

await writeFile(distHtml, output);
console.log(`Pré-rendu injecté ✓  (${appHtml.length} caractères de HTML statique)`);

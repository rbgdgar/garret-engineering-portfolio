import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const sourceUrl = process.env.STATIC_EXPORT_SOURCE ?? "http://127.0.0.1:8787/";
const outputDirectory = resolve(process.argv[2] ?? "static-export");
const clientDirectory = resolve("dist/client");

const response = await fetch(sourceUrl);
if (!response.ok) {
  throw new Error(`Unable to render ${sourceUrl}: ${response.status} ${response.statusText}`);
}

const html = await response.text();
const requiredContent = [
  "garret.rebagoda@gmail.com",
  "https://www.linkedin.com/in/garretrebagoda/",
  "https://github.com/rbgdgar",
  "/Garret-Rebagoda-CV.pdf",
];

for (const value of requiredContent) {
  if (!html.includes(value)) {
    throw new Error(`Rendered page is missing required content: ${value}`);
  }
}

await rm(outputDirectory, { recursive: true, force: true });
await mkdir(outputDirectory, { recursive: true });
await cp(clientDirectory, outputDirectory, { recursive: true });
for (const buildMetadata of [
  ".vite",
  ".wrangler",
  "_headers",
  ".assetsignore",
  "vinext-client-entry-manifest.json",
]) {
  await rm(resolve(outputDirectory, buildMetadata), { recursive: true, force: true });
}
await writeFile(resolve(outputDirectory, "index.html"), html, "utf8");
await writeFile(resolve(outputDirectory, ".nojekyll"), "", "utf8");

console.log(`Static portfolio exported to ${outputDirectory}`);

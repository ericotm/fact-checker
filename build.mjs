// Joins src/ into one file, index.html, that opens straight from disk or GitHub Pages.
import { readFileSync as read, writeFileSync } from "node:fs";
const src = new URL("./src/", import.meta.url);
const text = (f) => read(new URL(f, src), "utf8");
const font = (f) => read(new URL(f, src)).toString("base64");
const css = text("style.css")
  .replace("{{FONT_UI}}", () => font("schibsted-grotesk-latin-wght-normal.woff2"))
  .replace("{{FONT_CLAIM}}", () => font("libre-caslon-text-latin-400-normal.woff2"));
const html = text("index.html").replace("/*CSS*/", () => css).replace("/*JS*/", () => text("app.js"));
writeFileSync(new URL("./index.html", import.meta.url), html);
console.log(`index.html ${(html.length / 1024).toFixed(0)} KB`);

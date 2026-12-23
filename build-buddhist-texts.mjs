// Makes buddhist-texts.json, the file the app searches for sayings of the Buddha.
// Usage: node build-buddhist-texts.mjs <folder with the "published" branch of github.com/suttacentral/bilara-data>
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const root = join(process.argv[2], "translation/en/sujato/sutta");
const files = readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".json")).sort(new Intl.Collator("en", { numeric: true }).compare);
const texts = [], ranges = {}, seen = new Set();
for (const f of files) {
  const file = f.split(/[\\/]/).pop().split("_")[0], groups = new Map(), names = [];
  const r = /^([a-z]+(?:\d+(?=\.))?)\.?(\d+-\d+)$/.exec(file);
  if (r) (ranges[r[1]] ??= []).push(r[2]);
  for (const [key, raw] of Object.entries(JSON.parse(readFileSync(join(root, f), "utf8")))) {
    const value = raw.replace(/<[^>]*>/g, ""), [uid, place] = key.split(":"), section = place.split(".")[0];
    if (section === "0") { if (value.trim()) names.push(value.trim()); continue; }
    if (!value.trim()) continue;
    if (!groups.has(uid)) groups.set(uid, new Map());
    const sections = groups.get(uid);
    // Verses number every line, prose numbers every paragraph.
    const id = place.includes(".") ? section : "verse";
    sections.set(id, [...(sections.get(id) || []), value.trim()]);
  }
  for (const [uid, sections] of groups) {
    const parts = [];
    for (const lines of sections.values()) {
      const whole = lines.join(" ");
      if (seen.has(whole)) continue; // Stock passages repeat word for word in many discourses.
      seen.add(whole);
      let part = "";
      for (const line of lines) { if (part && part.length + line.length > 500) { parts.push(part); part = ""; } part += (part ? " " : "") + line; }
      parts.push(part);
    }
    if (parts.length) texts.push([uid, uid === file ? "" : file, names.at(-1) || "", parts]);
  }
}
writeFileSync(new URL("./buddhist-texts.json", import.meta.url), JSON.stringify({ about: "Early Buddhist discourses, translated from the Pali by Bhikkhu Sujato (Verses of the Senior Monks and Nuns with Jessica Walton). From SuttaCentral, https://github.com/suttacentral/bilara-data, public domain (CC0). Each text: id, file, title, passages. Passages that repeat word for word are listed once.", texts }));
console.log(texts.length, "texts", texts.reduce((n, t) => n + t[3].length, 0), "passages");
console.log("SUTTA_RANGES =", JSON.stringify(Object.fromEntries(Object.entries(ranges).map(([k, v]) => [k, v.join(" ")]))));

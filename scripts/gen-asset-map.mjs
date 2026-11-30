// Generates IMAGE-ASSET-MAP.md from src/config/images.js (single source of truth).
import { writeFileSync, existsSync } from "node:fs";
import { images } from "../src/config/images.js";
const rows = Object.entries(images).map(([id, m]) => {
  const present = existsSync(new URL(`../public${m.src}`, import.meta.url));
  return `| \`${id}\` | \`${m.src}\` | ${present ? "file present" : "file missing"} | ${m.source}${m.credit ? ` — ${m.credit}` : ""} | ${m.used} | ${m.status} | ${m.kind === "company" ? "Genuine company asset" : "Illustrative stock photography"} | ${m.search} |`;
});
const md = `# IMAGE-ASSET-MAP

Generated from \`src/config/images.js\` by \`npm run asset-map\`. **No image URL on this site has been verified** (the build environment had no internet). Every entry below needs a photo chosen, downloaded, licence-checked and saved at the stated path.

- *Illustrative stock photography* must never be presented as the company's premises, staff, packaging or achievements. The footer and gallery say so.
- *Genuine company asset* = a photograph supplied by the business. None supplied yet.
- A missing file shows a neutral tonal block (never an illustration) so layouts stay intact.

| Id | Path | File | Source | Intended page / section | Verification | Type | Suggested search phrase |
|---|---|---|---|---|---|---|---|
${rows.join("\n")}

Total entries: ${rows.length}.
`;
writeFileSync(new URL("../IMAGE-ASSET-MAP.md", import.meta.url), md);
console.log(`IMAGE-ASSET-MAP.md written (${rows.length} entries)`);

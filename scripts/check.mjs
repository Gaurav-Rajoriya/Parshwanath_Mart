// Offline sanity checks (no dependencies needed beyond a global TypeScript for syntax parsing, which is optional).
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname, resolve, extname } from "node:path";
import { createRequire } from "node:module";
const root = resolve(new URL("..", import.meta.url).pathname);
const src = join(root, "src");
const walk = (d) => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]));
const files = walk(src).filter((f) => /\.(jsx?|css)$/.test(f));
let errors = 0, warnings = 0;
const err = (m) => { errors++; console.log("ERROR  " + m); }, warn = (m) => { warnings++; console.log("WARN   " + m); };
const rel = (f) => f.replace(root + "/", "");

// 1. JSX syntax (needs TypeScript; skipped with a warning if unavailable)
let ts = null;
try { ts = createRequire(import.meta.url)("typescript"); } catch { try { ts = createRequire("/home/claude/.npm-global/lib/node_modules/")("typescript"); } catch { /* none */ } }
if (ts) for (const f of files.filter((f) => /\.jsx?$/.test(f))) {
  const out = ts.transpileModule(readFileSync(f, "utf8"), { reportDiagnostics: true, fileName: f.endsWith("x") ? "a.jsx" : "a.js", compilerOptions: { jsx: ts.JsxEmit.Preserve, module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, allowJs: true } });
  out.diagnostics.forEach((d) => err(`${rel(f)}: syntax: ${ts.flattenDiagnosticMessageText(d.messageText, "\n")}`));
} else warn("typescript not found: JSX syntax not checked");

// 2. Imports resolve; named imports exist; unused imports
const exportsOf = (f) => { const s = readFileSync(f, "utf8"), set = new Set();
  for (const m of s.matchAll(/export\s+(?:const|let|function|class)\s+([A-Za-z0-9_$]+)/g)) set.add(m[1]);
  for (const m of s.matchAll(/export\s*\{([^}]+)\}/g)) m[1].split(",").forEach((x) => set.add(x.trim().split(/\s+as\s+/).pop()));
  if (/export\s+default/.test(s)) set.add("default"); return set; };
const resolveImp = (from, spec) => { const base = resolve(dirname(from), spec); return [base, base + ".js", base + ".jsx", join(base, "index.js"), join(base, "index.jsx")].find((p) => existsSync(p) && statSync(p).isFile()); };
for (const f of files.filter((f) => /\.jsx?$/.test(f))) {
  const s = readFileSync(f, "utf8");
  for (const m of s.matchAll(/import\s+([\s\S]*?)\s+from\s+["']([^"']+)["']/g)) {
    const [, clause, spec] = m;
    const names = [];
    const def = clause.match(/^([A-Za-z0-9_$]+)\s*(,|$)/); if (def) names.push(["default", def[1]]);
    const named = clause.match(/\{([\s\S]*)\}/); if (named) named[1].split(",").map((x) => x.trim()).filter(Boolean).forEach((x) => { const [a, b] = x.split(/\s+as\s+/); names.push([a, b || a]); });
    const ns = clause.match(/\*\s+as\s+([A-Za-z0-9_$]+)/); if (ns) names.push(["*", ns[1]]);
    names.forEach(([, local]) => { const uses = (s.match(new RegExp(`\\b${local.replace(/\$/g, "\\$")}\\b`, "g")) || []).length; if (uses < 2) warn(`${rel(f)}: unused import ${local}`); });
    if (spec.startsWith(".")) {
      if (spec.endsWith(".css")) { if (!existsSync(resolve(dirname(f), spec))) err(`${rel(f)}: missing ${spec}`); continue; }
      const target = resolveImp(f, spec); if (!target) { err(`${rel(f)}: cannot resolve ${spec}`); continue; }
      const ex = exportsOf(target);
      names.forEach(([n]) => { if (n !== "*" && !ex.has(n)) err(`${rel(f)}: '${n}' is not exported by ${spec}`); });
    }
  }
}

// 3. Routes: every internal link target exists in App.jsx
const app = readFileSync(join(src, "App.jsx"), "utf8");
const routes = [...app.matchAll(/path="([^"]+)"/g)].map((m) => m[1]).filter((p) => p !== "*");
const routeRe = routes.map((r) => new RegExp("^" + r.replace(/:[^/]+/g, "[^/]+") + "$"));
const links = new Set();
for (const f of files.filter((f) => /\.jsx?$/.test(f))) { const s = readFileSync(f, "utf8");
  for (const m of s.matchAll(/\bto=(?:"|\{`)(\/[^"`?$]*)/g)) links.add(m[1]);
  for (const m of s.matchAll(/\["(\/[a-z-]*)",\s*"/g)) links.add(m[1]); }
for (const l of links) { const clean = l.replace(/\/$/, "") || "/"; if (!routeRe.some((r) => r.test(clean)) && !/^\/products$/.test(clean)) { if (clean === "/products/") continue; err(`link target ${l} has no route`); } }
console.log(`routes: ${routes.join(", ")}`);

// 4. Image ids used in code exist in the manifest; product data ids exist
const { images } = await import(new URL("../src/config/images.js", import.meta.url));
const { products } = await import(new URL("../src/data/products.js", import.meta.url));
const used = new Set();
for (const f of files.filter((f) => /\.jsx?$/.test(f))) { const s = readFileSync(f, "utf8");
  for (const m of s.matchAll(/Photo id="([a-z0-9-]+)"/g)) used.add(m[1]);
  for (const m of s.matchAll(/image="([a-z0-9-]+)"/g)) used.add(m[1]);
  for (const m of s.matchAll(/"((?:g|q|t|story)-[a-z0-9-]+)"/g)) used.add(m[1]); }
products.forEach((p) => [p.heroImg, p.detailImg].forEach((id) => { if (!images[id]) err(`product ${p.slug}: image id ${id} not in manifest`); else used.add(id); }));
for (const id of used) if (!images[id]) err(`image id "${id}" used in code but missing from manifest`);
const unused = Object.keys(images).filter((id) => !used.has(id)); if (unused.length) warn(`manifest ids never referenced: ${unused.join(", ")}`);
const missingFiles = Object.values(images).filter((m) => !existsSync(join(root, "public", m.src))).length;
console.log(`images: ${Object.keys(images).length} in manifest, ${missingFiles} photo files pending (expected until photos are added)`);

// 5. Products unique content & no forbidden numeric claims
const seen = new Map();
products.forEach((p) => [...p.intro, ...p.traits.map((t) => t[1]), ...p.uses, ...p.sourcing.map((t) => t[1]), ...p.handling.map((t) => t[1])].forEach((t) => { if (seen.has(t)) err(`duplicate product text in ${p.slug} and ${seen.get(t)}: "${t.slice(0, 50)}"`); seen.set(t, p.slug); }));
const claim = /\b\d+(\.\d+)?\s?(%|percent|mt|kg|tons?|tonnes|ppm|mesh|days)\b|\b(iso|haccp|fssai|apeda|organic certified|grade a)\b/i;
for (const f of files.filter((f) => /\.jsx?$/.test(f))) readFileSync(f, "utf8").split("\n").forEach((ln, i) => { if (claim.test(ln) && !/import|\/\/|Fssai/.test(ln)) warn(`${rel(f)}:${i + 1}: possible unsupported claim: ${ln.trim().slice(0, 80)}`); });

// 6. CSS classes referenced in JSX exist in styles.css (rough)
const css = readFileSync(join(src, "styles.css"), "utf8");
const cssClasses = new Set([...css.matchAll(/\.([a-zA-Z][\w-]*)/g)].map((m) => m[1]));
const jsxClasses = new Set();
for (const f of files.filter((f) => f.endsWith(".jsx"))) for (const m of readFileSync(f, "utf8").matchAll(/className="([^"{}]+)"/g)) m[1].split(/\s+/).forEach((c) => c && jsxClasses.add(c));
[...jsxClasses].filter((c) => !cssClasses.has(c) && !["page", "ph", "skip", "fade", "hero-copy", "intro-copy", "why-list", "trade-tease"].includes(c)).forEach((c) => warn(`class "${c}" used in JSX has no CSS rule`));

console.log(`\n${errors} error(s), ${warnings} warning(s)`);
process.exit(errors ? 1 : 0);

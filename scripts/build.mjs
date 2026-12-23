// Construit l'appli dans dist/ : JavaScript (esbuild), styles, images, polices.
// node scripts/build.mjs        -> construction
// node scripts/build.mjs --apk  -> construction pour l'application Android
// node scripts/build.mjs --serve -> serveur local http://localhost:8080
import { build, context } from "esbuild";
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const R = join(dirname(fileURLToPath(import.meta.url)), "..");
const D = join(R, "dist");
const SERVE = process.argv.includes("--serve");
const APK = process.argv.includes("--apk");
const VERSION = Number(process.env.APK_VERSION || 0);

rmSync(D, { recursive: true, force: true });
mkdirSync(join(D, "polices"), { recursive: true });
cpSync(join(R, "public"), D, { recursive: true });
const POL = [
  ["noto-sans-cuneiform", "noto-sans-cuneiform-cuneiform-400-normal", "Cuneiform", 400],
  ["fraunces", "fraunces-latin-500-normal", "Fraunces", 500],
  ["fraunces", "fraunces-latin-700-normal", "Fraunces", 700],
  ["nunito", "nunito-latin-500-normal", "Nunito", 500],
  ["nunito", "nunito-latin-700-normal", "Nunito", 700],
  ["nunito", "nunito-latin-800-normal", "Nunito", 800],
  ["nunito", "nunito-latin-ext-700-normal", "Nunito", 700],
];
let css = "";
for (const [pkg, f, fam, w] of POL) {
  cpSync(join(R, "node_modules/@fontsource", pkg, "files", f + ".woff2"), join(D, "polices", f + ".woff2"));
  css += `@font-face{font-family:'${fam}';font-weight:${w};font-display:swap;src:url(polices/${f}.woff2) format('woff2')}\n`;
}
writeFileSync(join(D, "polices.css"), css);
cpSync(join(R, "index.html"), join(D, "index.html"));

const opts = {
  entryPoints: [join(R, "src/main.tsx")],
  bundle: true, minify: !SERVE, outfile: join(D, "app.js"), format: "iife", target: "es2020",
  jsx: "automatic", loader: { ".css": "css" },
  define: { __APK__: String(APK), __APK_VERSION__: String(VERSION), "process.env.NODE_ENV": SERVE ? '"development"' : '"production"' },
};
if (SERVE) {
  const ctx = await context(opts);
  await ctx.watch();
  await ctx.serve({ servedir: D, port: 8080 });
  console.log("http://localhost:8080");
} else {
  await build(opts);
  console.log("Construit dans dist/ (APK : " + APK + ", version " + VERSION + ")");
}

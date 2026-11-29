// design-sync build step (cfg.buildCmd). Run from the repo root: node .design-sync/build.mjs
//  1. Compiles .design-sync/app.css (app/globals.css + Tailwind v4) -> .design-sync/pkg/dist/app.css
//  2. Emits .d.ts for the UI kit with the repo's tsc -> .design-sync/pkg/types/
//  3. Writes types/index.d.ts exporting the component roots listed in config.componentSrcMap,
//     which is the component list the converter reads.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs"
import { dirname, resolve, relative, basename } from "node:path"
import { createRequire } from "node:module"
import { execFileSync } from "node:child_process"

const require = createRequire(import.meta.url)
const pkgDir = resolve(".design-sync/pkg")

// 1. CSS. postcss isn't a direct dependency of the app (pnpm nests it): load it from where
// @tailwindcss/postcss resolves it.
const tailwindPath = require.resolve("@tailwindcss/postcss")
const tailwind = require(tailwindPath)
const postcss = createRequire(tailwindPath)("postcss")
const from = resolve(".design-sync/app.css")
const to = resolve(pkgDir, "dist/app.css")
const css = await postcss([tailwind({ base: process.cwd() })]).process(readFileSync(from, "utf8"), {
  from,
  to
})
mkdirSync(dirname(to), { recursive: true })
writeFileSync(to, css.css)
console.log(`css: ${relative(process.cwd(), to)} (${css.css.length} bytes)`)

// 2. Types.
const typesDir = resolve(pkgDir, "types")
rmSync(typesDir, { recursive: true, force: true })
execFileSync(resolve("node_modules/.bin/tsc"), ["-p", resolve(pkgDir, "tsconfig.types.json")], {
  stdio: "inherit"
})

// 3. Index of component roots.
const cfg = JSON.parse(readFileSync(".design-sync/config.json", "utf8"))
const lines = Object.entries(cfg.componentSrcMap ?? {})
  .filter(([, p]) => typeof p === "string")
  .map(([name, p]) => `export { ${name} } from "./components/ui/${basename(p, ".tsx")}"`)
writeFileSync(resolve(typesDir, "index.d.ts"), lines.join("\n") + "\n")
console.log(`types: ${lines.length} component roots -> ${relative(process.cwd(), typesDir)}/index.d.ts`)
